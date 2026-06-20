/**
 * 金融风险知识图谱 - 主程序
 * 包含: 图谱可视化 / 节点交互 / 智谱 GLM-4.5-Flash AI 对话
 */
(function () {
  'use strict';

  /* ============================================================
     一、配置
     ============================================================ */
  // 智谱 GLM-4.5-Flash 配置
  // 注意: 静态站点(GitHub Pages)无法隐藏密钥，此处为演示用途直接嵌入。
  //       生产环境建议通过后端代理转发请求以保护密钥安全。
  const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
  const ZHIPU_API_KEY = '325d6fa364954d2e871c30ba95b553bd.KBdQdqgJgELJBhnv';
  const ZHIPU_MODEL = 'glm-4.5-flash';

  // 节点分组样式
  const GROUP_STYLE = {
    risk:    { color: '#ff5470', glow: 'rgba(255,84,112,0.6)',  label: '金融风险' },
    product: { color: '#2dd4ff', glow: 'rgba(45,212,255,0.6)',  label: '金融产品' },
    market:  { color: '#f5c451', glow: 'rgba(245,196,81,0.6)',  label: '金融市场' },
    tool:    { color: '#5eead4', glow: 'rgba(94,234,212,0.6)',  label: '管理工具' },
    model:   { color: '#c084fc', glow: 'rgba(192,132,252,0.6)', label: '风险建模' },
    ai:      { color: '#f97316', glow: 'rgba(249,115,22,0.6)',  label: 'AI金融科技' }
  };

  /* ============================================================
     二、知识图谱可视化
     ============================================================ */
  let network = null;
  let allNodes = [];
  let allEdges = [];
  let nodesView = null;
  let edgesView = null;
  let activeGroups = { risk: true, product: true, market: true, tool: true, model: true, ai: true };
  let physicsEnabled = true;

  function initGraph() {
    const data = window.KG_DATA;

    // 构建节点
    allNodes = data.nodes.map(function (n) {
      const st = GROUP_STYLE[n.group];
      return {
        id: n.id,
        label: n.label,
        group: n.group,
        desc: n.desc,
        shape: 'dot',
        size: n.group === 'risk' ? 22 : (n.group === 'market' ? 20 : 18),
        color: {
          background: st.color,
          border: st.color,
          highlight: { background: st.color, border: '#ffffff' },
          hover: { background: st.color, border: '#ffffff' }
        },
        font: {
          color: '#eaf0ff',
          size: 14,
          face: 'Noto Sans SC',
          strokeWidth: 3,
          strokeColor: 'rgba(7,11,22,0.9)',
          vadjust: -28
        },
        shadow: { enabled: true, color: st.glow, size: 18, x: 0, y: 0 }
      };
    });

    // 构建边
    allEdges = data.edges.map(function (e, i) {
      return {
        id: 'e' + i,
        from: e.from,
        to: e.to,
        label: e.label,
        font: {
          color: '#5d6b8c',
          size: 9,
          face: 'JetBrains Mono',
          strokeWidth: 3,
          strokeColor: 'rgba(7,11,22,0.9)'
        },
        color: { color: 'rgba(120,145,200,0.22)', highlight: '#f5c451', hover: 'rgba(120,145,200,0.5)' },
        width: 1.2,
        smooth: { enabled: true, type: 'continuous', roundness: 0.5 },
        arrows: { to: { enabled: true, scaleFactor: 0.5 } }
      };
    });

    const nodesDS = new vis.DataSet(allNodes);
    const edgesDS = new vis.DataSet(allEdges);
    nodesView = new vis.DataView(nodesDS, { filter: function (n) { return activeGroups[n.group]; } });
    edgesView = new vis.DataView(edgesDS, {
      filter: function (e) {
        const fromNode = nodesDS.get(e.from);
        const toNode = nodesDS.get(e.to);
        return fromNode && toNode && activeGroups[fromNode.group] && activeGroups[toNode.group];
      }
    });

    const container = document.getElementById('network');
    const options = {
      autoResize: true,
      interaction: { hover: true, tooltipDelay: 120, zoomView: true, dragView: true },
      physics: {
        enabled: true,
        solver: 'forceAtlas2Based',
        forceAtlas2Based: {
          gravitationalConstant: -55,
          centralGravity: 0.012,
          springLength: 130,
          springConstant: 0.05,
          damping: 0.5,
          avoidOverlap: 0.6
        },
        stabilization: { enabled: true, iterations: 220, fit: true },
        timestep: 0.45
      }
    };

    network = new vis.Network(container, { nodes: nodesView, edges: edgesView }, options);

    // 统计
    document.getElementById('stat-nodes').textContent = allNodes.length;
    document.getElementById('stat-edges').textContent = allEdges.length;

    // 稳定后隐藏加载提示
    network.once('stabilizationIterationsDone', function () {
      const ld = document.getElementById('graph-loading');
      ld.classList.add('hidden');
      setTimeout(function () { network.fit({ animation: { duration: 600 } }); }, 100);
    });

    // 点击节点
    network.on('click', function (params) {
      if (params.nodes.length > 0) {
        showDetail(params.nodes[0]);
      } else {
        hideDetail();
      }
    });

    // 悬停光标
    network.on('hoverNode', function () { container.style.cursor = 'pointer'; });
    network.on('blurNode', function () { container.style.cursor = 'default'; });
  }

  /* ============================================================
     三、节点详情面板
     ============================================================ */
  function showDetail(nodeId) {
    const node = allNodes.find(function (n) { return n.id === nodeId; });
    if (!node) return;

    const st = GROUP_STYLE[node.group];
    const tag = document.getElementById('detail-tag');
    tag.textContent = st.label;
    tag.setAttribute('data-group', node.group);

    document.getElementById('detail-title').textContent = node.label;
    document.getElementById('detail-desc').textContent = node.desc;

    // 关联节点
    const related = [];
    window.KG_DATA.edges.forEach(function (e) {
      if (e.from === nodeId) related.push({ id: e.to, label: e.label, dir: 'out' });
      else if (e.to === nodeId) related.push({ id: e.from, label: e.label, dir: 'in' });
    });

    const relWrap = document.getElementById('detail-relations');
    if (related.length === 0) {
      relWrap.innerHTML = '<span style="color:var(--text-muted);font-size:12px">暂无关联</span>';
    } else {
      const seen = {};
      relWrap.innerHTML = related.map(function (r) {
        const tn = allNodes.find(function (n) { return n.id === r.id; });
        if (!tn || seen[r.id]) return '';
        seen[r.id] = true;
        const tst = GROUP_STYLE[tn.group];
        return '<span class="relation-item" data-node="' + r.id + '">' +
          '<span class="arrow">' + (r.dir === 'out' ? '→' : '←') + '</span>' +
          '<span style="color:' + tst.color + '">●</span> ' + tn.label + '</span>';
      }).join('');
      // 点击关联节点
      relWrap.querySelectorAll('.relation-item').forEach(function (el) {
        el.addEventListener('click', function () {
          const targetId = this.getAttribute('data-node');
          network.selectNodes([targetId]);
          network.focus(targetId, { scale: 1.2, animation: { duration: 500 } });
          showDetail(targetId);
        });
      });
    }

    document.getElementById('detail-panel').classList.add('show');
  }

  function hideDetail() {
    document.getElementById('detail-panel').classList.remove('show');
  }

  /* ============================================================
     四、分组过滤
     ============================================================ */
  function initFilters() {
    document.querySelectorAll('.filter-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const g = this.getAttribute('data-group');
        activeGroups[g] = !activeGroups[g];
        this.classList.toggle('active', activeGroups[g]);
        nodesView.refresh();
        edgesView.refresh();
      });
    });
  }

  /* ============================================================
     五、图谱高亮 (AI 联动)
     ============================================================ */
  function highlightNodes(nodeIds) {
    if (!nodeIds || nodeIds.length === 0) return;
    // 确保相关分组可见
    nodeIds.forEach(function (id) {
      const n = allNodes.find(function (x) { return x.id === id; });
      if (n) activeGroups[n.group] = true;
    });
    document.querySelectorAll('.filter-chip').forEach(function (chip) {
      const g = chip.getAttribute('data-group');
      chip.classList.toggle('active', activeGroups[g]);
    });
    nodesView.refresh();
    edgesView.refresh();

    setTimeout(function () {
      network.selectNodes(nodeIds);
      network.focus(nodeIds[0], { scale: 1.1, animation: { duration: 700 } });
      const names = nodeIds.map(function (id) {
        const n = allNodes.find(function (x) { return x.id === id; });
        return n ? n.label : '';
      }).filter(Boolean).slice(0, 5).join('、');
      const banner = document.getElementById('highlight-banner');
      document.getElementById('hl-text').textContent = '已高亮: ' + names + (nodeIds.length > 5 ? ' 等' : '');
      banner.classList.add('show');
    }, 200);
  }

  function clearHighlight() {
    network.unselectAll();
    document.getElementById('highlight-banner').classList.remove('show');
  }

  /* ============================================================
     六、AI 对话 (智谱 GLM-4.5-Flash)
     ============================================================ */
  const chatBody = document.getElementById('chat-body');
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  let isResponding = false;
  let messageHistory = [];

  // 构建知识图谱上下文 (供 AI 参考)
  function buildKGContext() {
    const data = window.KG_DATA;
    const nodeMap = {};
    data.nodes.forEach(function (n) { nodeMap[n.id] = n; });

    const lines = ['以下是知识图谱中的全部节点与关系，请基于此回答用户问题：\n'];
    lines.push('【节点】');
    data.nodes.forEach(function (n) {
      lines.push('- [' + GROUP_STYLE[n.group].label + '] ' + n.label + '：' + n.desc);
    });
    lines.push('\n【关系】');
    data.edges.forEach(function (e) {
      const f = nodeMap[e.from] ? nodeMap[e.from].label : e.from;
      const t = nodeMap[e.to] ? nodeMap[e.to].label : e.to;
      lines.push('- ' + f + ' --(' + e.label + ')--> ' + t);
    });
    return lines.join('\n');
  }

  const SYSTEM_PROMPT =
    '你是"风险智析助手"，一个专业的金融风险知识图谱AI助手。' +
    '你的职责是基于知识图谱中的金融风险、金融产品、金融市场及风险管理工具的关联信息，' +
    '为用户解答金融风险相关问题。\n\n' +
    '回答要求：\n' +
    '1. 基于提供的知识图谱内容回答，确保准确专业；\n' +
    '2. 回答使用中文，条理清晰，可使用**加粗**、列表等Markdown格式；\n' +
    '3. 适当指出风险、产品、市场之间的关联关系；\n' +
    '4. 如用户问题涉及图谱中的具体节点，请结合该节点的描述展开；\n' +
    '5. 若问题超出图谱范围，可结合通用金融知识作答并说明。';

  // 简易 Markdown 渲染
  function renderMarkdown(text) {
    if (!text) return '';
    // 转义 HTML
    let html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // 代码块
    html = html.replace(/```([\s\S]*?)```/g, function (m, c) { return '<pre><code>' + c + '</code></pre>'; });
    // 行内代码
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // 加粗
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // 标题
    html = html.replace(/^### (.+)$/gm, '<p><strong>$1</strong></p>');
    // 有序列表
    html = html.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>[\s\S]*?<\/li>)(?!\s*<li>)/g, '<ol>$1</ol>');
    // 无序列表
    html = html.replace(/^[-•]\s+(.+)$/gm, '<li>$1</li>');
    // 段落与换行
    html = html.split(/\n{2,}/).map(function (block) {
      if (block.startsWith('<ol>') || block.startsWith('<pre>')) return block;
      return '<p>' + block.replace(/\n/g, '<br>') + '</p>';
    }).join('');
    return html;
  }

  function appendMessage(role, content) {
    // 移除欢迎消息
    const welcome = document.getElementById('welcome-msg');
    if (welcome) welcome.remove();

    const msg = document.createElement('div');
    msg.className = 'msg ' + role;
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = role === 'user' ? '我' : 'AI';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = role === 'user' ? '<p>' + content.replace(/</g, '&lt;') + '</p>' : renderMarkdown(content);
    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
    return bubble;
  }

  function appendTyping() {
    const msg = document.createElement('div');
    msg.className = 'msg ai';
    msg.id = 'typing-msg';
    msg.innerHTML = '<div class="msg-avatar">AI</div><div class="msg-bubble"><div class="typing-indicator"><span></span><span></span><span></span></div></div>';
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function removeTyping() {
    const t = document.getElementById('typing-msg');
    if (t) t.remove();
  }

  // 调用智谱 GLM-4.5-Flash (流式)
  async function callZhipuStream(userText) {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT + '\n\n' + buildKGContext() }
    ];
    messageHistory.forEach(function (m) { messages.push(m); });
    messages.push({ role: 'user', content: userText });

    const body = {
      model: ZHIPU_MODEL,
      messages: messages,
      stream: true,
      temperature: 0.7,
      max_tokens: 2048,
      thinking: { type: 'disabled' }
    };

    const resp = await fetch(ZHIPU_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + ZHIPU_API_KEY
      },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(function () { return ''; });
      throw new Error('API请求失败(' + resp.status + '): ' + errText.slice(0, 200));
    }

    return resp;
  }

  // 解析 SSE 流
  async function readStream(resp, onChunk) {
    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let fullText = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || !line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (payload === '[DONE]') continue;
        try {
          const json = JSON.parse(payload);
          const choice = json.choices && json.choices[0];
          if (choice) {
            const delta = choice.delta || {};
            // 跳过 reasoning_content (思考内容)
            if (delta.content) {
              fullText += delta.content;
              onChunk(fullText);
            }
          }
        } catch (e) { /* 忽略解析异常 */ }
      }
    }
    return fullText;
  }

  // 从 AI 回复中提取节点名并高亮
  function extractAndHighlight(text) {
    const matches = [];
    window.KG_DATA.nodes.forEach(function (n) {
      if (text.indexOf(n.label) !== -1) matches.push(n.id);
    });
    if (matches.length > 0) highlightNodes(matches.slice(0, 8));
  }

  async function sendMessage(text) {
    if (isResponding || !text.trim()) return;
    isResponding = true;
    sendBtn.disabled = true;
    clearHighlight();

    appendMessage('user', text);
    messageHistory.push({ role: 'user', content: text });

    appendTyping();

    try {
      const resp = await callZhipuStream(text);
      removeTyping();
      const bubble = appendMessage('ai', '');
      let firstChunk = true;

      await readStream(resp, function (current) {
        if (firstChunk) { firstChunk = false; }
        bubble.innerHTML = renderMarkdown(current);
        chatBody.scrollTop = chatBody.scrollHeight;
      });

      const finalText = bubble.textContent || '';
      messageHistory.push({ role: 'assistant', content: finalText });
      extractAndHighlight(finalText);
    } catch (err) {
      removeTyping();
      const bubble = appendMessage('ai', '');
      bubble.innerHTML = '<p style="color:var(--risk)">⚠ 抱歉，AI 服务暂时不可用。</p><p style="color:var(--text-muted);font-size:12px;margin-top:6px">' +
        (err.message || '未知错误') + '</p>';
    } finally {
      isResponding = false;
      sendBtn.disabled = false;
      chatInput.focus();
    }
  }

  /* ============================================================
     七、输入交互
     ============================================================ */
  function initChat() {
    function send() {
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = '';
      chatInput.style.height = 'auto';
      sendMessage(text);
    }

    sendBtn.addEventListener('click', send);
    chatInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send();
      }
    });
    // 自适应高度
    chatInput.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 100) + 'px';
    });

    // 建议问题
    document.querySelectorAll('.suggestion-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const q = this.getAttribute('data-q');
        sendMessage(q);
      });
    });
  }

  /* ============================================================
     八、工具栏按钮
     ============================================================ */
  function initToolbar() {
    document.getElementById('btn-fit').addEventListener('click', function () {
      network.fit({ animation: { duration: 600 } });
    });
    document.getElementById('btn-physics').addEventListener('click', function () {
      physicsEnabled = !physicsEnabled;
      network.setOptions({ physics: { enabled: physicsEnabled } });
    });
    document.getElementById('detail-close').addEventListener('click', function () {
      hideDetail();
      network.unselectAll();
    });
    document.getElementById('hl-close').addEventListener('click', clearHighlight);
  }

  /* ============================================================
     九、启动
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initGraph();
    initFilters();
    initChat();
    initToolbar();
  });
})();
