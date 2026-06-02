class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

let root = null;

// INSERT NODE (BST)
function insert(root, value) {
  if (root === null) return new Node(value);

  if (value < root.value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }

  return root;
}

function insertNode() {
  let val = parseInt(document.getElementById("nodeValue").value);
  if (isNaN(val)) return;

  root = insert(root, val);
  drawTree();
  updateStats();
}

// SEARCH
function search(root, value) {
  if (!root) return false;
  if (root.value === value) return true;

  return value < root.value
    ? search(root.left, value)
    : search(root.right, value);
}

function searchNode() {
  let val = parseInt(document.getElementById("searchValue").value);
  let result = search(root, val);

  document.getElementById("result").innerText =
    result ? "✅ Node Found" : "❌ Not Found";
}

// TRAVERSALS
function inorderTraversal(root, res = []) {
  if (root) {
    inorderTraversal(root.left, res);
    res.push(root.value);
    inorderTraversal(root.right, res);
  }
  return res;
}

function preorderTraversal(root, res = []) {
  if (root) {
    res.push(root.value);
    preorderTraversal(root.left, res);
    preorderTraversal(root.right, res);
  }
  return res;
}

function postorderTraversal(root, res = []) {
  if (root) {
    postorderTraversal(root.left, res);
    postorderTraversal(root.right, res);
    res.push(root.value);
  }
  return res;
}

function inorder() {
  document.getElementById("result").innerText =
    "Inorder: " + inorderTraversal(root).join(" ");
}

function preorder() {
  document.getElementById("result").innerText =
    "Preorder: " + preorderTraversal(root).join(" ");
}

function postorder() {
  document.getElementById("result").innerText =
    "Postorder: " + postorderTraversal(root).join(" ");
}

// TREE STATS
function countNodes(root) {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

function height(root) {
  if (!root) return 0;
  return 1 + Math.max(height(root.left), height(root.right));
}

function leafCount(root) {
  if (!root) return 0;
  if (!root.left && !root.right) return 1;
  return leafCount(root.left) + leafCount(root.right);
}

function updateStats() {
  document.getElementById("stats").innerText =
    `Nodes: ${countNodes(root)} | Height: ${height(root)} | Leaves: ${leafCount(root)}`;
}

// DRAW TREE (Canvas)
function drawTree() {
  const canvas = document.getElementById("treeCanvas");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  function drawNode(node, x, y, gap) {
    if (!node) return;

    ctx.beginPath();
    ctx.arc(x, y, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "#3498db";
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "white";
    ctx.fillText(node.value, x - 5, y + 5);

    if (node.left) {
      ctx.moveTo(x, y);
      ctx.lineTo(x - gap, y + 70);
      ctx.stroke();
      drawNode(node.left, x - gap, y + 70, gap / 2);
    }

    if (node.right) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + gap, y + 70);
      ctx.stroke();
      drawNode(node.right, x + gap, y + 70, gap / 2);
    }
  }

  ctx.font = "14px Arial";
  drawNode(root, canvas.width / 2, 50, 120);
}