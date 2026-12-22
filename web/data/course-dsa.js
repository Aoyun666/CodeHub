/* ================= 数据结构与算法 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.dsa = {
  id: 'dsa',
  name: '数据结构与算法',
  badge: 'DSA',
  group: 'other',
  cat: 'cs',
  desc: '程序 = 数据结构 + 算法。系统掌握线性表、栈与队列、树、图、查找排序与经典算法思想。',
  level: '零基础 → 进阶',
  chapters: [
    {
      id: 'dsa1', title: '复杂度分析与线性表', duration: '18 分钟',
      intro: '数据结构研究数据如何在内存中组织，算法研究如何高效地处理数据。本章先讲清衡量效率的“大 O 表示法”，再介绍最基础的线性表——数组与链表。',
      content: [
        { t: 'h2', v: '为什么要学数据结构与算法' },
        { t: 'p', v: '同样是查找一个数据，在 100 万个元素中顺序查找可能要比较 100 万次，而用哈希表平均只需要 1 次。数据结构决定了数据怎么存，算法决定了怎么算，二者共同决定了程序的运行效率。' },
        { t: 'ul', v: ['逻辑结构：集合、线性结构（一对一）、树形结构（一对多）、图形结构（多对多）', '物理结构：顺序存储（数组，内存连续）与链式存储（链表，通过指针相连）', '算法五特性：有穷性、确定性、可行性、输入、输出', '衡量标准：时间复杂度与空间复杂度，用大 O 表示法描述增长趋势'] },
        { t: 'h2', v: '时间复杂度大 O 表示法' },
        { t: 'p', v: '时间复杂度描述算法运行时间随数据规模 n 增长的趋势，只保留最高阶项并忽略系数。例如 3n² + 2n + 1 记作 O(n²)。常见复杂度从低到高依次是：O(1)、O(log n)、O(n)、O(n log n)、O(n²)、O(2ⁿ)、O(n!)。' },
        { t: 'table', head: ['复杂度', '名称', '典型场景'], rows: [['O(1)', '常数阶', '数组按下标访问、哈希表查找'], ['O(log n)', '对数阶', '二分查找、平衡二叉树查找'], ['O(n)', '线性阶', '遍历数组、单层循环'], ['O(n log n)', '线性对数阶', '归并排序、快速排序、堆排序'], ['O(n²)', '平方阶', '冒泡排序、插入排序、双重循环'], ['O(2ⁿ)', '指数阶', '递归求斐波那契、子集枚举']] },
        { t: 'code', lang: 'python', label: 'complexity.py', v: 'nums = [5, 2, 9, 1, 7, 3]\nn = len(nums)\n\n# O(1)：只执行一次，与 n 无关\nfirst = nums[0]\n\n# O(n)：一层循环，执行 n 次\ntotal = 0\nfor x in nums:\n    total += x\n\n# O(n^2)：两层循环嵌套，执行 n * n 次\ncount = 0\nfor i in range(n):\n    for j in range(n):\n        count += 1\n\n# O(log n)：每次循环规模减半\nstep, m = 0, n\nwhile m > 1:\n    m //= 2\n    step += 1\n\nprint(first, total, count, step)   # 5 27 36 2' },
        { t: 'img', src: 'img/dsa/dsa-big-o.png', alt: '常见复杂度函数的增长速度对比', cap: '常见复杂度函数的增长速度对比' },
        { t: 'h2', v: '顺序表（数组）与链表' },
        { t: 'p', v: '顺序表在内存中连续存放元素，支持 O(1) 随机访问，但插入和删除需要移动元素，平均 O(n)。链表由节点通过指针串起来，插入删除只改指针 O(1)，但访问第 k 个元素必须从头遍历 O(n)，且每个节点额外占用指针空间。' },
        { t: 'table', head: ['操作', '顺序表', '单链表'], rows: [['按下标访问', 'O(1)', 'O(n)'], ['查找某元素', 'O(n)', 'O(n)'], ['插入/删除（已知位置）', 'O(n)，需移动元素', 'O(1)，改指针'], ['内存占用', '连续，可预分配', '分散，每节点多一个指针'], ['缓存友好性', '好（局部性好）', '差（节点分散）']] },
        { t: 'h2', v: '单链表的实现' },
        { t: 'p', v: '下面的示例用 Python 类模拟链表节点，演示尾插建表、遍历和删除。链表题目的核心是“先找到前驱节点，再改指针”，不要丢失后面的链。' },
        { t: 'code', lang: 'python', label: 'linked_list.py', v: 'class Node:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n\n    def append(self, val):\n        new = Node(val)\n        if self.head is None:\n            self.head = new\n            return\n        cur = self.head\n        while cur.next:\n            cur = cur.next\n        cur.next = new\n\n    def remove(self, val):\n        dummy = Node(0)\n        dummy.next = self.head\n        prev, cur = dummy, self.head\n        while cur:\n            if cur.val == val:\n                prev.next = cur.next\n                break\n            prev, cur = cur, cur.next\n        self.head = dummy.next\n\n    def show(self):\n        cur, out = self.head, []\n        while cur:\n            out.append(str(cur.val))\n            cur = cur.next\n        print(" -> ".join(out))\n\nlst = LinkedList()\nfor x in [1, 2, 3, 4]:\n    lst.append(x)\nlst.remove(3)\nlst.show()          # 1 -> 2 -> 4' },
        { t: 'tip', v: '<b>小提示：</b>分析复杂度时只看最坏情况下的增长趋势，常数因子可以忽略，但也要记住实际工程中常数影响很大：同样是 O(n log n)，归并排序通常比快速排序稳定，但快速排序常数更小、缓存更友好。' },
        { t: 'img', src: 'img/dsa/dsa-linked-list.png', alt: '单链表：头指针 HEAD 指向第一个结点，每个结点存数据与 next 指针，末尾指向 NULL', cap: '单链表：头指针 HEAD 指向第一个结点，每个结点存数据与 next 指针，末尾指向 NULL' }
      ],
      quiz: [
        { q: '算法的时间复杂度 O(log n) 通常出现在哪种场景？', options: ['每次操作都使问题规模减半', '遍历长度为 n 的数组', '两层循环嵌套', '递归计算斐波那契'], answer: 0, explain: '每次循环或递归让规模减半（如二分查找、每次 n //= 2），循环次数就是 log₂n 级别，即 O(log n)。' },
        { q: '关于单链表，下列说法正确的是？', options: ['支持 O(1) 时间按下标随机访问', '每个节点只需要存放数据，不需要指针', '链表必须占用一段连续的内存空间', '已知某节点位置时，插入和删除的时间复杂度是 O(1)'], answer: 3, explain: '链表改指针即可完成插入删除，代价 O(1)；但查找第 k 个元素需要从头遍历 O(n)，且节点内存分散。' },
        { q: '表达式 2n² + 5n + 100 对应的时间复杂度是？', options: ['O(n)', 'O(n²)', 'O(2n²)', 'O(n³)'], answer: 1, explain: '大 O 只保留最高阶项并忽略系数，因此是 O(n²)。' }
      ]
    },
    {
      id: 'dsa2', title: '栈与队列', duration: '16 分钟',
      intro: '栈和队列都是操作受限的线性表：栈只在一端进出，遵循“后进先出”；队列从一端进、另一端出，遵循“先进先出”。它们在括号匹配、表达式求值、函数调用、广度优先搜索中应用广泛。',
      content: [
        { t: 'h2', v: '栈：后进先出' },
        { t: 'p', v: '栈（Stack）只允许在栈顶进行插入和删除，最后放入的元素最先取出（LIFO）。常见操作有入栈 push、出栈 pop、取栈顶 top、判空。用 Python 的 list 即可模拟，append 和 pop 都在末尾操作，复杂度 O(1)。' },
        { t: 'code', lang: 'python', label: 'stack.py', v: 'stack = []\n\nstack.append(1)      # 入栈\nstack.append(2)\nstack.append(3)\nprint(stack[-1])     # 栈顶元素：3\nprint(stack.pop())   # 出栈：3\nprint(stack.pop())   # 出栈：2\nprint(stack)         # [1]' },
        { t: 'img', src: 'img/dsa/dsa-stack.png', alt: '栈：只在一端入栈和出栈，后进先出', cap: '栈：只在一端入栈和出栈，后进先出' },
        { t: 'h2', v: '栈的经典应用：括号匹配' },
        { t: 'p', v: '遇到左括号就入栈，遇到右括号就看栈顶是否是匹配的左括号，是则弹出，否则匹配失败。扫描结束后栈必须为空。' },
        { t: 'code', lang: 'python', label: 'brackets.py', v: 'def is_valid(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack[-1] != pairs[ch]:\n                return False\n            stack.pop()\n    return len(stack) == 0\n\nprint(is_valid("{[()]}"))   # True\nprint(is_valid("([)]"))     # False' },
        { t: 'h2', v: '队列：先进先出' },
        { t: 'p', v: '队列（Queue）在队尾插入元素、在队头删除元素，最先进入的元素最先离开（FIFO）。普通列表的 pop(0) 是 O(n)，因此 Python 中推荐使用 collections.deque，它在两端插入删除都是 O(1)。' },
        { t: 'code', lang: 'python', label: 'queue.py', v: 'from collections import deque\n\nq = deque()\nq.append(1)        # 入队（队尾）\nq.append(2)\nq.append(3)\nprint(q.popleft()) # 出队（队头）：1\nprint(q[0])        # 队头元素：2\nprint(q)           # deque([2, 3])' },
        { t: 'table', head: ['结构', '特点', '常见应用'], rows: [['栈', '后进先出 LIFO，只在栈顶操作', '括号匹配、表达式求值、函数调用栈、浏览器后退、单调栈'], ['队列', '先进先出 FIFO，队尾进队头出', 'BFS 广度优先搜索、任务调度、消息队列'], ['双端队列', '两端都可以进出', '滑动窗口最大值、回文检查'], ['循环队列', '用固定数组和两个指针实现，解决假溢出', '生产者消费者、缓冲区']] },
        { t: 'img', src: 'img/dsa/dsa-queue.png', alt: '队列：队尾入队、队头出队，先进先出', cap: '队列：队尾入队、队头出队，先进先出' },
        { t: 'h2', v: '循环队列与假溢出' },
        { t: 'p', v: '用普通数组实现队列时，随着出队，front 不断后移，即使数组前面有空位，rear 也可能到达数组末尾，这就是“假溢出”。解决办法是把数组看成环形，rear 和 front 到达末尾后绕回 0，用 (rear + 1) % capacity 计算下一个位置。通常约定队空条件为 front == rear，队满条件为 (rear + 1) % capacity == front，即牺牲一个存储单元来区分队空和队满。' },
        { t: 'h2', v: '用两个栈实现队列' },
        { t: 'p', v: '栈是后进先出，两个栈倒一次就变成了先进先出：一个栈负责入队（in_stack），出队时若 out_stack 为空，就把 in_stack 中的元素全部弹出并压入 out_stack，再从 out_stack 弹出。每个元素最多被搬运两次，均摊复杂度为 O(1)。' },
        { t: 'code', lang: 'python', label: 'two_stacks_queue.py', v: 'class MyQueue:\n    def __init__(self):\n        self.in_stack = []\n        self.out_stack = []\n\n    def push(self, x):\n        self.in_stack.append(x)\n\n    def pop(self):\n        if not self.out_stack:\n            while self.in_stack:\n                self.out_stack.append(self.in_stack.pop())\n        return self.out_stack.pop()\n\n    def peek(self):\n        if not self.out_stack:\n            while self.in_stack:\n                self.out_stack.append(self.in_stack.pop())\n        return self.out_stack[-1]\n\nq = MyQueue()\nq.push(1)\nq.push(2)\nprint(q.pop())     # 1\nprint(q.peek())    # 2' },
        { t: 'tip', v: '<b>小提示：</b>用列表模拟队列时不要写 list.pop(0)，因为每次都要把后面所有元素整体前移，复杂度为 O(n)。在循环中反复出队，会从 O(n) 退化成 O(n²)，应改用 collections.deque。' }
      ],
      quiz: [
        { q: '元素 1、2、3 依次入栈，再连续出栈两次，两次出栈的元素依次是？', options: ['1、2', '3、1', '3、2', '2、1'], answer: 2, explain: '栈遵循后进先出，最后入栈的 3 最先出栈，然后是 2。' },
        { q: '在 Python 中实现一个高效的队列，应优先使用？', options: ['list，入队 append，出队 pop(0)', 'set，入队 add，出队 pop', 'tuple，入队 append，出队 pop', 'collections.deque，入队 append，出队 popleft'], answer: 3, explain: 'deque 两端操作均为 O(1)；list 的 pop(0) 需要移动全部元素，是 O(n)。' },
        { q: '关于循环队列的判满条件，下列哪种说法正确？', options: ['常见做法是牺牲一个单元，用 (rear + 1) % capacity == front 判断队满', 'front == rear 表示队满', '循环队列不需要记录队头指针', '循环队列无法解决假溢出问题'], answer: 0, explain: 'front == rear 用来表示队空；牺牲一个存储单元后，(rear + 1) % capacity == front 表示队满，这样就能区分队空与队满。' }
      ]
    },
    {
      id: 'dsa3', title: '树与二叉树', duration: '20 分钟',
      intro: '树是一种一对多的非线性结构，用来表示层级关系，如文件目录、组织架构。二叉树是每个节点最多有两个孩子的树，是学习树结构的起点，也是堆、二叉搜索树、红黑树、哈夫曼树的基础。',
      content: [
        { t: 'h2', v: '树的基本概念' },
        { t: 'p', v: '树由 n 个节点组成的有限集合，有且只有一个根节点，其余节点分成若干个互不相交的子树。节点的度是它拥有的子树个数，树的度是所有节点度的最大值。从根到某节点的路径长度为该节点的深度，节点最大的层次称为树的高度。' },
        { t: 'ul', v: ['节点的度：节点拥有的孩子个数；叶子节点：度为 0 的节点', '树的深度（高度）：树中节点的最大层次', '二叉树：每个节点最多有两个孩子，分别称为左孩子和右孩子', '满二叉树：每一层节点都达到最大个数，深度为 k 时共有 2^k - 1 个节点', '完全二叉树：除最后一层外每层都满，最后一层节点靠左排列，可用数组顺序存储', '性质：第 i 层最多 2^(i-1) 个节点；深度为 k 的二叉树最多 2^k - 1 个节点'] },
        { t: 'h2', v: '二叉树的遍历' },
        { t: 'p', v: '遍历就是把树中每个节点访问一次。按根节点被访问的时机分为前序（根左右）、中序（左根右）、后序（左右根），还有按层从上到下、从左到右的层序遍历（借助队列实现）。' },
        { t: 'code', lang: 'python', label: 'tree_traverse.py', v: 'class TreeNode:\n    def __init__(self, val):\n        self.val = val\n        self.left = None\n        self.right = None\n\ndef preorder(root, res):\n    if not root:\n        return\n    res.append(root.val)\n    preorder(root.left, res)\n    preorder(root.right, res)\n\ndef inorder(root, res):\n    if not root:\n        return\n    inorder(root.left, res)\n    res.append(root.val)\n    inorder(root.right, res)\n\ndef postorder(root, res):\n    if not root:\n        return\n    postorder(root.left, res)\n    postorder(root.right, res)\n    res.append(root.val)\n\n# 构造一棵树：      1\n#                /   \\\n#               2     3\n#              / \\\n#             4   5\nroot = TreeNode(1)\nroot.left, root.right = TreeNode(2), TreeNode(3)\nroot.left.left, root.left.right = TreeNode(4), TreeNode(5)\n\nfor fn in (preorder, inorder, postorder):\n    out = []\n    fn(root, out)\n    print(out)\n# 前序 [1, 2, 4, 5, 3]  中序 [4, 2, 5, 1, 3]  后序 [4, 5, 2, 3, 1]' },
        { t: 'img', src: 'img/dsa/dsa-inorder.png', alt: '中序遍历：左子树 → 根 → 右子树', cap: '中序遍历：左子树 → 根 → 右子树' },
        { t: 'h2', v: '层序遍历与求树高' },
        { t: 'p', v: '层序遍历借助队列：先把根节点入队，每次弹出队头并把它的非空孩子依次入队，直到队列为空。求树高可以用递归：树高等于左右子树高度的较大值加 1。' },
        { t: 'code', lang: 'python', label: 'bfs_height.py', v: 'from collections import deque\n\nclass TreeNode:\n    def __init__(self, val):\n        self.val = val\n        self.left = None\n        self.right = None\n\ndef level_order(root):\n    if not root:\n        return []\n    res, q = [], deque([root])\n    while q:\n        node = q.popleft()\n        res.append(node.val)\n        if node.left:\n            q.append(node.left)\n        if node.right:\n            q.append(node.right)\n    return res\n\ndef height(root):\n    if not root:\n        return 0\n    return max(height(root.left), height(root.right)) + 1\n\n# 构造与前面相同的树：1 为根，2、3 为孩子，2 有孩子 4、5\nroot = TreeNode(1)\nroot.left, root.right = TreeNode(2), TreeNode(3)\nroot.left.left, root.left.right = TreeNode(4), TreeNode(5)\n\nprint(level_order(root))   # [1, 2, 3, 4, 5]\nprint(height(root))        # 3' },
        { t: 'h2', v: '二叉搜索树' },
        { t: 'p', v: '二叉搜索树（BST）满足：左子树上所有节点的值都小于根节点，右子树上所有节点的值都大于根节点。它的中序遍历结果一定是一个升序序列，因此查找、插入、删除的平均复杂度为 O(log n)；但如果插入的数据本身有序，树会退化成链表，复杂度变成 O(n)。' },
        { t: 'table', head: ['操作', '平衡情况', '退化情况'], rows: [['查找', 'O(log n)', 'O(n)'], ['插入', 'O(log n)', 'O(n)'], ['删除', 'O(log n)', 'O(n)'], ['中序遍历', 'O(n)', 'O(n)']] },
        { t: 'tip', v: '<b>小提示：</b>只知道前序序列不能唯一确定一棵二叉树，必须配合中序序列才能唯一确定；前序和后序同样不能唯一确定。做题时牢记“前序找根，中序分左右，递归建树”的口诀。' },
        { t: 'img', src: 'img/dsa/dsa-bst-valid.png', alt: '二叉搜索树：左子树都比根小，右子树都比根大', cap: '二叉搜索树：左子树都比根小，右子树都比根大' }
      ],
      quiz: [
        { q: '一棵完全二叉树的层序遍历序列为 1, 2, 3, 4, 5，节点 2 的左孩子和右孩子分别是？', options: ['4 和 5', '3 和 4', '4 和 3', '不存在'], answer: 0, explain: '完全二叉树按层从左到右编号：1 的左右孩子是 2、3，2 的左右孩子是 4、5。' },
        { q: '对二叉搜索树进行哪种遍历，可以得到一个升序序列？', options: ['前序遍历', '后序遍历', '层序遍历', '中序遍历'], answer: 3, explain: '二叉搜索树左子树都小于根、右子树都大于根，中序遍历按“左-根-右”访问，恰好是升序。' },
        { q: '一棵深度为 4 的满二叉树，共有多少个节点？', options: ['8', '16', '15', '31'], answer: 2, explain: '深度为 k 的满二叉树节点总数为 2^k - 1 = 2^4 - 1 = 15。' }
      ]
    },
    {
      id: 'dsa4', title: '图：存储与遍历', duration: '20 分钟',
      intro: '图用来表示多对多的关系，如社交网络、道路地图、课程先修关系。本章介绍图的两种存储方式（邻接矩阵、邻接表）以及深度优先搜索和广度优先搜索。',
      content: [
        { t: 'h2', v: '图的基本概念' },
        { t: 'p', v: '图 G = (V, E) 由顶点集合 V 和边集合 E 组成。边有方向的叫有向图，没有方向的叫无向图。顶点的度是与它相连的边数，有向图中分为入度和出度。带权值的图称为网。' },
        { t: 'ul', v: ['连通图：无向图中任意两个顶点之间都有路径', '强连通图：有向图中任意两个顶点可以互相到达', '生成树：包含图中全部 n 个顶点、只有 n-1 条边的极小连通子图', '回路（环）：起点和终点相同的路径', '简单路径：路径上除起点终点外不出现重复顶点的路径'] },
        { t: 'h2', v: '邻接矩阵与邻接表' },
        { t: 'table', head: ['存储方式', '空间', '优点', '缺点'], rows: [['邻接矩阵', 'O(V²)', '判断两点是否有边 O(1)，实现简单', '稀疏图浪费空间，遍历邻居 O(V)'], ['邻接表', 'O(V + E)', '节省空间，遍历邻居高效', '判断两点是否相邻需要遍历链表'], ['边集数组', 'O(E)', '适合 Kruskal 等按边处理的算法', '难以快速找到某点的邻居']] },
        { t: 'p', v: '选择建议：稠密图（边数接近 V²）用邻接矩阵；稀疏图（边数远小于 V²）用邻接表。下面的示例使用邻接表存储无向图。' },
        { t: 'code', lang: 'python', label: 'graph.py', v: '# 用字典的邻接表表示无向图\n#   0 —— 1\n#   |    |\n#   2 —— 3\n\ngraph = {\n    0: [1, 2],\n    1: [0, 3],\n    2: [0, 3],\n    3: [1, 2]\n}\n\nfor v, neighbors in graph.items():\n    print(f"顶点 {v} 的邻居：{neighbors}")' },
        { t: 'img', src: 'img/dsa/dsa-adj-matrix.png', alt: '邻接矩阵：用二维数组表示顶点之间是否有边', cap: '邻接矩阵：用二维数组表示顶点之间是否有边' },
        { t: 'img', src: 'img/dsa/dsa-adj-list.png', alt: '邻接表：每个顶点挂一条链表存它的邻居', cap: '邻接表：每个顶点挂一条链表存它的邻居' },
        { t: 'h2', v: '深度优先搜索 DFS' },
        { t: 'p', v: 'DFS 沿一条路一直走到底，走不通再回退到上一个分叉口换一条路，用递归或栈实现。需要用 visited 集合记录已访问的节点，避免在环中无限循环。DFS 适合求连通分量、路径问题、拓扑排序。' },
        { t: 'code', lang: 'python', label: 'dfs.py', v: 'def dfs(graph, start, visited=None):\n    if visited is None:\n        visited = set()\n    visited.add(start)\n    print(start, end=" ")\n    for nxt in graph[start]:\n        if nxt not in visited:\n            dfs(graph, nxt, visited)\n    return visited\n\ngraph = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2]}\ndfs(graph, 0)      # 0 1 3 2' },
        { t: 'img', src: 'img/dsa/dsa-dfs.png', alt: 'DFS：沿着一条路走到底，再回溯换路', cap: 'DFS：沿着一条路走到底，再回溯换路' },
        { t: 'h2', v: '广度优先搜索 BFS' },
        { t: 'p', v: 'BFS 从起点开始一层层向外扩展，用队列实现：先访问距离起点为 1 的所有邻居，再访问距离为 2 的节点。BFS 得到的路径一定是边数最少的路径，适合求无权图的最短路径。' },
        { t: 'code', lang: 'python', label: 'bfs.py', v: 'from collections import deque\n\ndef bfs(graph, start):\n    visited = {start}\n    q = deque([start])\n    order = []\n    while q:\n        node = q.popleft()\n        order.append(node)\n        for nxt in graph[node]:\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append(nxt)\n    return order\n\ngraph = {0: [1, 2], 1: [0, 3], 2: [0, 3], 3: [1, 2]}\nprint(bfs(graph, 0))    # [0, 1, 2, 3]' },
        { t: 'img', src: 'img/dsa/dsa-bfs.png', alt: 'BFS：借助队列一层一层向外扩展', cap: 'BFS：借助队列一层一层向外扩展' },
        { t: 'h2', v: 'DFS 与 BFS 对比' },
        { t: 'ul', v: ['DFS 用栈（或递归），空间取决于树/图的高度；BFS 用队列，空间取决于最宽的一层', 'BFS 首次到达某个节点时走过的边数一定最少，可用于无权图最短路径', 'DFS 适合找所有路径、判断连通性、拓扑排序；BFS 适合求最短步数、层次遍历', '两种遍历的时间复杂度都是 O(V + E)（邻接表存储），每个顶点和每条边只被处理常数次'] },
        { t: 'tip', v: '<b>常见坑：</b>遍历图时忘记用 visited 标记已访问节点，遇到有环的图就会陷入死循环或栈溢出。另外，BFS 应在节点“入队时”就标记 visited，而不是出队时，否则同一个节点可能被重复入队多次。' }
      ],
      quiz: [
        { q: '对于稀疏图，通常选用哪种存储方式更节省空间？', options: ['邻接矩阵', '二维数组', '邻接矩阵和邻接表占用相同空间', '邻接表'], answer: 3, explain: '邻接矩阵空间 O(V²)，邻接表 O(V + E)。稀疏图 E 远小于 V²，邻接表明显更省空间。' },
        { q: '在无权图中求从起点到终点的最少边数路径，最适合使用？', options: ['深度优先搜索 DFS', '冒泡排序', '广度优先搜索 BFS', '二分查找'], answer: 2, explain: 'BFS 按距离起点由近到远逐层访问，第一次到达某节点时的路径边数一定最少。' },
        { q: '使用邻接表存储的图，DFS 和 BFS 的时间复杂度都是？', options: ['O(V + E)', 'O(V²)', 'O(E²)', 'O(log V)'], answer: 0, explain: '邻接表存储时，每个顶点被访问一次，每条边被检查常数次，总复杂度为 O(V + E)。' }
      ]
    },
    {
      id: 'dsa5', title: '查找与排序', duration: '22 分钟',
      intro: '查找是在数据中找到目标元素，排序是把数据按某种规则排好序。本章介绍顺序查找、二分查找、哈希查找，以及冒泡、插入、选择、快速、归并等经典排序算法。',
      content: [
        { t: 'h2', v: '顺序查找与二分查找' },
        { t: 'p', v: '顺序查找从头到尾逐个比较，对数据没有要求，时间复杂度 O(n)。二分查找要求数据有序，每次取中间元素比较，可以排除一半数据，时间复杂度 O(log n)。' },
        { t: 'code', lang: 'python', label: 'binary_search.py', v: 'def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nnums = [1, 3, 5, 7, 9, 11]\nprint(binary_search(nums, 7))    # 3\nprint(binary_search(nums, 4))    # -1' },
        { t: 'img', src: 'img/dsa/dsa-linear-search.png', alt: '顺序查找：从头到尾逐个比较', cap: '顺序查找：从头到尾逐个比较' },
        { t: 'h2', v: '哈希查找' },
        { t: 'p', v: '哈希表通过哈希函数把关键字直接映射到存储位置，平均查找、插入、删除都是 O(1)。不同关键字映射到同一位置叫哈希冲突，常用解决办法有链地址法（同一位置挂链表）和开放定址法（按某种规则探测下一个空位）。Python 的 dict 和 set 底层就是哈希表。' },
        { t: 'img', src: 'img/dsa/dsa-hash-table.png', alt: '哈希表：通过哈希函数把键映射到桶中', cap: '哈希表：通过哈希函数把键映射到桶中' },
        { t: 'h2', v: '常见排序算法对比' },
        { t: 'table', head: ['算法', '平均时间', '最坏时间', '空间', '稳定性'], rows: [['冒泡排序', 'O(n²)', 'O(n²)', 'O(1)', '稳定'], ['选择排序', 'O(n²)', 'O(n²)', 'O(1)', '不稳定'], ['插入排序', 'O(n²)', 'O(n²)', 'O(1)', '稳定'], ['希尔排序', 'O(n^1.3)', 'O(n²)', 'O(1)', '不稳定'], ['快速排序', 'O(n log n)', 'O(n²)', 'O(log n)', '不稳定'], ['归并排序', 'O(n log n)', 'O(n log n)', 'O(n)', '稳定'], ['堆排序', 'O(n log n)', 'O(n log n)', 'O(1)', '不稳定'], ['计数/基数排序', 'O(n + k)', 'O(n + k)', 'O(n + k)', '稳定']] },
        { t: 'h2', v: '冒泡排序与插入排序' },
        { t: 'p', v: '冒泡排序相邻元素两两比较，逆序就交换，每一轮把最大的元素“冒”到末尾。插入排序把每个元素插入到前面已排好序的序列中的合适位置，数据接近有序时效率很高。' },
        { t: 'code', lang: 'python', label: 'basic_sort.py', v: 'def bubble_sort(nums):\n    n = len(nums)\n    for i in range(n - 1):\n        swapped = False\n        for j in range(n - 1 - i):\n            if nums[j] > nums[j + 1]:\n                nums[j], nums[j + 1] = nums[j + 1], nums[j]\n                swapped = True\n        if not swapped:       # 本轮没有交换，说明已经有序\n            break\n    return nums\n\ndef insertion_sort(nums):\n    for i in range(1, len(nums)):\n        cur = nums[i]\n        j = i - 1\n        while j >= 0 and nums[j] > cur:\n            nums[j + 1] = nums[j]\n            j -= 1\n        nums[j + 1] = cur\n    return nums\n\nprint(bubble_sort([5, 2, 9, 1, 5, 6]))      # [1, 2, 5, 5, 6, 9]\nprint(insertion_sort([5, 2, 9, 1, 5, 6]))   # [1, 2, 5, 5, 6, 9]' },
        { t: 'img', src: 'img/dsa/dsa-insertion-sort.png', alt: '插入排序：把当前元素插入到前面已排好的序列中', cap: '插入排序：把当前元素插入到前面已排好的序列中' },
        { t: 'h2', v: '快速排序与归并排序' },
        { t: 'p', v: '快速排序选一个基准值，把比它小的放左边、大的放右边，再对左右两部分递归排序，平均 O(n log n)，是实际应用中最常用的排序。归并排序把数组不断对半拆分到只剩一个元素，再两两合并有序数组，稳定且最坏也是 O(n log n)，代价是需要额外的 O(n) 空间。' },
        { t: 'code', lang: 'python', label: 'quick_merge.py', v: 'def quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    pivot = nums[len(nums) // 2]\n    left = [x for x in nums if x < pivot]\n    mid = [x for x in nums if x == pivot]\n    right = [x for x in nums if x > pivot]\n    return quick_sort(left) + mid + quick_sort(right)\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    a, b = merge_sort(nums[:mid]), merge_sort(nums[mid:])\n    res, i, j = [], 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            res.append(a[i]); i += 1\n        else:\n            res.append(b[j]); j += 1\n    return res + a[i:] + b[j:]\n\nprint(quick_sort([8, 3, 5, 1, 9, 2]))    # [1, 2, 3, 5, 8, 9]\nprint(merge_sort([8, 3, 5, 1, 9, 2]))    # [1, 2, 3, 5, 8, 9]' },
        { t: 'tip', v: '<b>怎么选排序：</b>数据量小（n 小于 20）用插入排序；数据量大且追求速度用快速排序（可先用随机基准避免最坏情况）；要求稳定或数据存放在链表中用归并排序；数据范围小且是整数用计数排序；工程中直接使用语言内置的 sort()，它通常是经过优化的 Timsort。' },
        { t: 'img', src: 'img/dsa/dsa-quick-sort.png', alt: '快速排序：以基准值划分左右两部分，再分别递归', cap: '快速排序：以基准值划分左右两部分，再分别递归' }
      ],
      quiz: [
        { q: '二分查找能正常工作的前提条件是？', options: ['数据量必须大于 1000', '数据必须是整数', '数据必须是有序的', '数据必须存储在链表中'], answer: 2, explain: '二分查找每次通过中间元素排除一半数据，只有数据有序时这个判断才成立。' },
        { q: '下列排序算法中，最坏时间复杂度为 O(n log n) 且是稳定排序的是？', options: ['快速排序', '冒泡排序', '归并排序', '堆排序'], answer: 2, explain: '归并排序稳定且最坏、平均都是 O(n log n)；快速排序最坏 O(n²) 且不稳定；冒泡最坏 O(n²)；堆排序不稳定。' },
        { q: '在长度为 n 的有序数组上进行二分查找，最多需要比较多少次？', options: ['约 log₂n 次', 'n 次', 'n / 2 次', 'n² 次'], answer: 0, explain: '每次比较后问题规模减半，最多比较次数为 ⌊log₂n⌋ + 1 级别，即 O(log n)。' }
      ]
    },
    {
      id: 'dsa6', title: '算法思想：递归、分治、动态规划与贪心', duration: '22 分钟',
      intro: '掌握几种核心的算法思想，比记住具体算法更重要。递归是很多算法的基础，分治、动态规划、贪心是解决最优化问题的三大常用策略。',
      content: [
        { t: 'h2', v: '递归：自己调用自己' },
        { t: 'p', v: '递归必须满足两个条件：一是存在终止条件（递归出口），二是每次递归都向出口靠近。递归让代码非常简洁，但递归层数太深会栈溢出，且可能存在大量重复计算，这时可以加缓存或改写成递推。' },
        { t: 'code', lang: 'python', label: 'recursion.py', v: 'def factorial(n):\n    if n <= 1:               # 递归出口\n        return 1\n    return n * factorial(n - 1)\n\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)   # 朴素递归，n 大了会非常慢\n\nprint(factorial(5))     # 120\nprint(fib(10))          # 55' },
        { t: 'h2', v: '分治算法' },
        { t: 'p', v: '分治思想：把一个大问题分解成若干个规模更小的子问题，分别求解后再合并结果。典型应用有归并排序、快速排序、二分查找、大整数乘法。分治算法的复杂度通常可以用主定理分析，归并排序的 T(n) = 2T(n/2) + O(n) 得到 O(n log n)。' },
        { t: 'ul', v: ['分解：将原问题划分为若干规模较小的同类子问题', '解决：递归地求解各个子问题，子问题足够小时直接求解', '合并：将子问题的解合并成原问题的解', '关键点：子问题之间相互独立，不包含公共子问题'] },
        { t: 'img', src: 'img/dsa/dsa-divide-conquer.png', alt: '分治：把问题拆成规模更小的子问题，分别求解再合并', cap: '分治：把问题拆成规模更小的子问题，分别求解再合并' },
        { t: 'h2', v: '动态规划' },
        { t: 'p', v: '动态规划适用于有“最优子结构”和“重叠子问题”的问题。核心步骤是定义状态、写出状态转移方程、确定初始条件和计算顺序。和分治的区别在于：动态规划的子问题之间是重叠的，需要把结果保存下来避免重复计算（记忆化或自底向上的填表）。' },
        { t: 'code', lang: 'python', label: 'dp.py', v: '# 1. 爬楼梯：每次走 1 或 2 阶，到第 n 阶有多少种走法\ndef climb(n):\n    if n <= 2:\n        return n\n    dp = [0] * (n + 1)\n    dp[1], dp[2] = 1, 2\n    for i in range(3, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp[n]\n\n# 2. 0-1 背包：n 件物品，容量 w，求最大价值\ndef knapsack(weights, values, cap):\n    dp = [0] * (cap + 1)\n    for i in range(len(weights)):\n        for c in range(cap, weights[i] - 1, -1):   # 逆序，保证每件只取一次\n            dp[c] = max(dp[c], dp[c - weights[i]] + values[i])\n    return dp[cap]\n\nprint(climb(5))                                        # 8\nprint(knapsack([2, 3, 4], [3, 4, 5], 7))               # 9（选第 2、3 件，重量 3+4=7）' },
        { t: 'img', src: 'img/dsa/dsa-lcs-table.png', alt: '最长公共子序列：用二维表格记录子问题的解', cap: '最长公共子序列：用二维表格记录子问题的解' },
        { t: 'h2', v: '贪心算法' },
        { t: 'p', v: '贪心算法在每一步都选择当前看起来最优的决策，希望最终得到全局最优。它不保证对所有问题都正确，能使用贪心的前提是问题具有“贪心选择性质”。典型例子有找零钱（硬币面额设计合理时）、活动选择问题、最小生成树的 Prim 和 Kruskal 算法、哈夫曼编码。' },
        { t: 'code', lang: 'python', label: 'greedy.py', v: '# 活动选择：每个活动有开始和结束时间，求最多能参加多少个活动\ndef max_activities(activities):\n    activities.sort(key=lambda x: x[1])   # 按结束时间从早到晚排序\n    count, end = 0, -1\n    for start, finish in activities:\n        if start >= end:                  # 当前活动与已选活动不冲突\n            count += 1\n            end = finish\n    return count\n\nacts = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9),\n        (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)]\nprint(max_activities(acts))    # 4，选中的是 (1,4) (5,7) (8,11) (12,16)' },
        { t: 'img', src: 'img/dsa/dsa-greedy.png', alt: '贪心：每一步都取当前看起来最好的选择', cap: '贪心：每一步都取当前看起来最好的选择' },
        { t: 'h2', v: '四种思想对比' },
        { t: 'table', head: ['思想', '核心', '典型问题'], rows: [['递归', '函数直接或间接调用自身，必须有出口', '阶乘、汉诺塔、树的遍历、全排列'], ['分治', '分解-解决-合并，子问题相互独立', '归并排序、快速排序、二分查找、快速幂'], ['动态规划', '定义状态 + 转移方程 + 保存子问题解', '背包问题、最长公共子序列、爬楼梯、编辑距离'], ['贪心', '每步取局部最优，不回头', '活动选择、找零钱、区间覆盖、最小生成树']] },
        { t: 'tip', v: '<b>刷题建议：</b>先写出暴力递归解法，观察有没有重复计算的子问题，如果有就用备忘录（如 Python 的 functools.lru_cache）优化，再尝试改写成自底向上的动态规划。这个“递归 → 记忆化 → 递推”的路径是理解动态规划最有效的办法。' }
      ],
      quiz: [
        { q: '递归函数必须包含的关键要素是？', options: ['循环语句', '全局变量', '终止条件（递归出口）', 'try...except 语句'], answer: 2, explain: '没有终止条件的递归会无限调用自身，最终导致栈溢出（RecursionError）。' },
        { q: '动态规划与分治法的主要区别是？', options: ['动态规划不能用递归实现', '动态规划的子问题相互重叠，需要保存中间结果避免重复计算', '分治法的效率一定低于动态规划', '动态规划只能解决背包问题'], answer: 1, explain: '分治的子问题相互独立，动态规划的子问题有重叠，所以用表格或备忘录把已求出的解存下来复用。' },
        { q: '活动选择问题中，贪心策略应按什么排序才能得到最多活动数？', options: ['按开始时间从早到晚', '按活动时长从短到长', '按活动编号从小到大', '按结束时间从早到晚'], answer: 3, explain: '结束越早，留下的空闲时间越多，能容纳的后续活动就越多，这是活动选择问题的经典贪心策略。' }
      ]
    }
  ]
};
