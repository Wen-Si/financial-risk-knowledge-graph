/**
 * Netlify Function: 智谱AI API代理 (安全加固版 v2.0)
 * 保护API密钥不暴露在前端代码中
 * 
 * 安全特性:
 * - CORS预检请求处理
 * - 服务端输入验证与长度限制
 * - 基于内存的简单频率限制
 * - 请求体大小限制
 * - 敏感信息过滤
 * 
 * 部署前需在Netlify环境变量中设置:
 * ZHIPU_API_KEY=你的智谱API密钥
 */

const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

// 简单的内存频率限制 (生产环境建议使用Redis/Upstash)
const RATE_LIMIT_WINDOW = 60000; // 1分钟窗口
const RATE_LIMIT_MAX_REQUESTS = 20; // 每个IP每分钟最多20次请求
const ipRequestMap = new Map();

// 定期清理过期的IP记录 (每5分钟)
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of ipRequestMap.entries()) {
    if (now - data.windowStart > RATE_LIMIT_WINDOW * 2) {
      ipRequestMap.delete(ip);
    }
  }
}, 300000);

function checkRateLimit(clientIP) {
  const now = Date.now();
  let record = ipRequestMap.get(clientIP);
  
  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW) {
    record = { count: 0, windowStart: now };
    ipRequestMap.set(clientIP, record);
  }
  
  record.count++;
  return record.count <= RATE_LIMIT_MAX_REQUESTS;
}

// CORS 头
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400'
};

exports.handler = async function(event, context) {
  // 处理 CORS 预检请求
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: CORS_HEADERS,
      body: ''
    };
  }

  // 只允许POST请求
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
    };
  }

  // 获取客户端IP并进行频率限制
  // 优先使用Netlify官方提供的真实客户端IP头
  const clientIP = event.headers['x-nf-client-connection-ip'] || 
                   (event.headers['x-forwarded-for'] ? event.headers['x-forwarded-for'].split(',')[0].trim() : null) ||
                   event.headers['client-ip'] || 
                   event.headers['x-real-ip'] || 
                   'unknown';
  const clientIPShort = clientIP.slice(0, 45); // 防止过长IP
  
  if (!checkRateLimit(clientIPShort)) {
    return {
      statusCode: 429,
      body: JSON.stringify({ error: 'Too many requests, please try again later' }),
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json', 'Retry-After': '60' }
    };
  }

  try {
    // 检查请求体大小 (限制为 1MB)
    if (!event.body || event.body.length > 1048576) {
      return {
        statusCode: 413,
        body: JSON.stringify({ error: 'Request body too large' }),
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      };
    }

    // 解析请求体
    let requestBody;
    try {
      requestBody = JSON.parse(event.body);
    } catch (e) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid JSON' }),
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      };
    }

    // 验证必要字段
    if (!requestBody.messages || !Array.isArray(requestBody.messages)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing or invalid messages field' }),
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      };
    }

    // 验证消息数量限制
    if (requestBody.messages.length > 30) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Too many messages' }),
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      };
    }

    // 验证并清理每条消息
    const MAX_MESSAGE_LENGTH = 8000; // 单条消息最大8000字符
    const safeMessages = requestBody.messages.map((msg, idx) => {
      if (!msg || typeof msg !== 'object') {
        return { role: idx === 0 ? 'system' : 'user', content: '' };
      }
      
      let role = msg.role;
      if (!['system', 'user', 'assistant'].includes(role)) {
        role = idx === 0 ? 'system' : 'user';
      }
      
      let content = msg.content;
      if (typeof content !== 'string') {
        content = JSON.stringify(content);
      }
      // 限制消息长度
      if (content.length > MAX_MESSAGE_LENGTH) {
        content = content.slice(0, MAX_MESSAGE_LENGTH);
      }
      
      return { role, content };
    });

    // 从环境变量获取API密钥
    const apiKey = process.env.ZHIPU_API_KEY;
    if (!apiKey) {
      console.error('ZHIPU_API_KEY environment variable not set');
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Server configuration error' }),
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      };
    }

    // 验证模型名称白名单
    const ALLOWED_MODELS = ['glm-4.5-flash', 'glm-4-flash', 'glm-4'];
    let model = requestBody.model || 'glm-4.5-flash';
    if (!ALLOWED_MODELS.includes(model)) {
      model = 'glm-4.5-flash';
    }

    // 安全限制: 参数验证
    const safeBody = {
      model: model,
      messages: safeMessages,
      stream: requestBody.stream !== false,
      temperature: Math.min(Math.max(Number(requestBody.temperature) || 0.7, 0), 1),
      max_tokens: Math.min(Math.max(Number(requestBody.max_tokens) || 2048, 1), 4096),
      thinking: { type: 'disabled' }
    };

    // 转发请求到智谱API (添加超时)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 50000); // 50秒超时
    
    let response;
    try {
      response = await fetch(ZHIPU_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify(safeBody),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    // 处理流式响应
    if (safeBody.stream) {
      const reader = response.body.getReader();
      
      return {
        statusCode: response.status,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
          'X-Content-Type-Options': 'nosniff'
        },
        body: new ReadableStream({
          async start(controller) {
            try {
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                controller.enqueue(value);
              }
            } catch (e) {
              console.error('Stream error:', e.message);
            } finally {
              controller.close();
            }
          }
        })
      };
    }

    // 非流式响应
    const data = await response.text();
    return {
      statusCode: response.status,
      body: data,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json',
        'X-Content-Type-Options': 'nosniff'
      }
    };

  } catch (error) {
    // 过滤错误信息，防止敏感信息泄露
    let errorMessage = 'Internal server error';
    if (error.name === 'AbortError') {
      errorMessage = 'Request timeout';
    }
    console.error('Proxy error:', error.name);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: errorMessage }),
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
    };
  }
};
