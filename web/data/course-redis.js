/* ================= Redis 缓存 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.redis = {
  id: 'redis',
  name: 'Redis 缓存',
  badge: 'Redis',
  group: 'other',
  cat: 'db',
  desc: '从安装到实战：掌握 Redis 五大数据类型与常用命令、持久化与高可用，搞懂缓存穿透、击穿与雪崩。',
  level: '零基础 → 实战',
  chapters: [
    {
      id: 'redis1', title: 'Redis 简介与安装', duration: '14 分钟',
      intro: 'Redis 是后端开发中使用最广泛的内存数据库。本章认识 Redis 的定位与特点，了解它能做什么、适合什么场景，并动手完成安装、启动与第一次连接。',
      content: [
        { t: 'h2', v: 'Redis 是什么' },
        { t: 'p', v: 'Redis（Remote Dictionary Server，远程字典服务）是一个用 C 语言编写的开源、高性能的键值（Key-Value）数据库。它把数据主要放在内存中，因此读写速度极快，单机每秒可以处理十万级别的请求，常被用作缓存、分布式锁、计数器、排行榜和消息队列。' },
        { t: 'p', v: '与 MySQL 这类关系型数据库不同，Redis 属于 NoSQL 家族，没有表、行、列的概念，也不支持 SQL 和复杂的多表连接。它用“键 → 值”的方式存数据，值可以是字符串、哈希、列表、集合、有序集合等多种结构。' },
        { t: 'table', head: ['对比项', 'MySQL', 'Redis'], rows: [['数据存储', '磁盘为主，内存做缓冲', '内存为主，可持久化到磁盘'], ['数据模型', '二维表，结构化', '键值对，多种数据结构'], ['查询方式', 'SQL', '命令（SET、GET、HSET 等）'], ['读写性能', '万级 QPS', '十万级 QPS'], ['事务能力', '完整 ACID 事务', '弱事务，MULTI/EXEC 仅保证命令顺序执行'], ['典型用途', '业务数据的持久化存储', '缓存、会话、计数、排行榜、分布式锁']] },
        { t: 'h2', v: 'Redis 的核心特点' },
        { t: 'ul', v: ['基于内存：数据读写都在内存完成，速度极快。', '丰富的数据类型：String、Hash、List、Set、ZSet 五种基础类型，还有 Bitmap、HyperLogLog、GEO、Stream。', '持久化：支持 RDB 快照和 AOF 日志，重启后可以恢复数据。', '单线程模型：命令执行是单线程的，天然没有并发竞争，也正因如此才能用一条命令实现原子操作和分布式锁。', '高可用与扩展：支持主从复制、哨兵（Sentinel）和集群（Cluster）。', '生态完善：Java 中常用 Spring Data Redis、Redisson、Jedis、Lettuce 等客户端。'] },
        { t: 'warn', v: '<b>注意：</b>“Redis 单线程”指的是执行命令的核心流程是单线程，并不是整个 Redis 只有一个线程。Redis 4.0 起引入了后台线程处理大键异步删除，6.0 起引入了多线程 IO 处理网络读写，但命令执行依然是单线程的。' },
        { t: 'h2', v: 'Redis 能做什么' },
        { t: 'table', head: ['应用场景', '用到的数据结构', '说明'], rows: [['缓存', 'String / Hash', '热点数据放 Redis，减少数据库压力，最主流的用法'], ['分布式锁', 'String + SET NX', '多台服务器抢同一把锁，保证同一时刻只有一个线程执行'], ['计数器', 'String（INCR）', '文章阅读量、点赞数、秒杀库存扣减'], ['排行榜', 'ZSet', '按分数排序，ZREVRANGE 取前 N 名'], ['会话共享', 'String / Hash', '集群部署时把 Session 统一存到 Redis'], ['消息队列', 'List / Stream', 'LPUSH + BRPOP 实现简单队列，Stream 支持消费组'], ['好友关系 / 去重', 'Set', '交集、并集、差集，天然去重']] },
        { t: 'h2', v: '在 Linux 上安装与启动' },
        { t: 'p', v: '生产环境推荐在 Linux 上部署。以下命令以 Ubuntu 为例，源码编译方式适合需要指定版本或自定义编译参数的场景；开发环境也可以直接用 apt 或 yum 安装，或者使用 Docker 一键启动。' },
        { t: 'code', lang: 'bash', label: '示例：安装与启动', v: '# 方式一：apt 直接安装（Ubuntu / Debian）\nsudo apt update\nsudo apt install redis-server -y\n\n# 方式二：源码编译安装\nwget https://download.redis.io/releases/redis-7.2.4.tar.gz\ntar -zxvf redis-7.2.4.tar.gz\ncd redis-7.2.4\nmake && sudo make install\n\n# 方式三：Docker 启动（开发环境最省事）\ndocker run -d --name myredis -p 6379:6379 redis:7.2\n\n# 前台启动（使用默认配置）\nredis-server\n\n# 后台启动（指定配置文件）\nredis-server /etc/redis/redis.conf --daemonize yes\n\n# 查看是否启动成功\nps -ef | grep redis\n\n# 关闭服务\nredis-cli shutdown' },
        { t: 'h2', v: 'redis.conf 常用配置' },
        { t: 'table', head: ['配置项', '默认值', '说明'], rows: [['bind', '127.0.0.1', '监听的网卡地址，远程访问需要改成 0.0.0.0 或服务器内网 IP'], ['port', '6379', '端口号'], ['daemonize', 'no', '是否以守护进程方式后台运行，生产环境设为 yes'], ['databases', '16', '数据库个数，编号 0 到 15，默认使用 0 号库'], ['save', '900 1 等', 'RDB 触发条件：多少秒内有多少次修改就保存'], ['appendonly', 'no', '是否开启 AOF 持久化，生产环境建议开启'], ['requirepass', '无', '连接密码，公网部署必须设置'], ['maxmemory', '无', '最大内存，建议设置为物理内存的 3/4 并配合淘汰策略'], ['protected-mode', 'yes', '保护模式，未设密码且非本机访问时拒绝连接']] },
        { t: 'h2', v: '连接与第一个命令' },
        { t: 'p', v: '使用 redis-cli 客户端连接服务器，-h 指定主机，-p 指定端口，-a 指定密码。连接成功后输入 PING 返回 PONG，说明服务正常。' },
        { t: 'code', lang: 'bash', label: '示例：客户端连接', v: 'redis-cli -h 127.0.0.1 -p 6379 -a 123456\n\n127.0.0.1:6379> PING\nPONG\n\n127.0.0.1:6379> SET name "CodeHub"\nOK\n\n127.0.0.1:6379> GET name\n"CodeHub"\n\n127.0.0.1:6379> INFO server\n# 查看服务器版本、运行时间等信息' },
        { t: 'tip', v: '<b>小提示：</b>Redis 的键名建议使用“业务:对象:ID”的命名规范，例如 user:1001:profile、order:2024:count，既方便在客户端工具里按前缀查看，也避免不同业务之间的键冲突。' }
      ],
      quiz: [
        { q: '关于 Redis 的说法，下列哪一项是正确的？', options: ['Redis 是关系型数据库，支持多表连接查询', 'Redis 数据主要存储在内存中，读写性能远高于磁盘数据库', 'Redis 不支持数据持久化，重启后数据一定全部丢失', 'Redis 的值只能存储字符串'], answer: 1, explain: 'Redis 是基于内存的键值数据库，性能极高；它支持 RDB、AOF 持久化，值也支持 Hash、List、Set、ZSet 等多种结构。' },
        { q: 'Redis 默认监听的端口号是？', options: ['3306', '6379', '8080', '27017'], answer: 1, explain: 'Redis 默认端口为 6379；3306 是 MySQL，27017 是 MongoDB，8080 是常见 Web 端口。' },
        { q: 'Redis 官方默认提供了多少个逻辑数据库（databases）？', options: ['1', '8', '16', '32'], answer: 2, explain: 'redis.conf 中 databases 默认值为 16，编号从 0 到 15，默认使用 0 号库，可通过 SELECT 命令切换。' }
      ]
    },
    {
      id: 'redis2', title: '五大数据类型', duration: '20 分钟',
      intro: 'String、Hash、List、Set、ZSet 是 Redis 的五种基础数据类型，也是面试和实战的重中之重。本章逐一讲解每种类型的结构、常用命令和适用场景。',
      content: [
        { t: 'h2', v: '类型总览' },
        { t: 'p', v: 'Redis 的键永远是字符串，所谓“数据类型”指的是值的数据结构。每种类型都有对应的底层编码实现，Redis 会根据数据大小自动选择最省内存的编码方式。' },
        { t: 'table', head: ['类型', '结构', '典型场景', '底层编码'], rows: [['String 字符串', '最简单的键值，值可以是文本、数字、二进制', '缓存对象、计数器、分布式锁、验证码', 'int、embstr、raw'], ['Hash 哈希', '键值对集合，类似一个小字典', '存储对象字段、购物车', 'listpack、hashtable'], ['List 列表', '有序、可重复的双向链表', '消息队列、最新消息列表、栈', 'quicklist'], ['Set 集合', '无序、自动去重的集合', '点赞去重、抽奖、共同好友', 'intset、listpack、hashtable'], ['ZSet 有序集合', '每个元素带一个 score 分数，按分数排序', '排行榜、延时队列', 'listpack、skiplist + hashtable']] },
        { t: 'h2', v: 'String 字符串' },
        { t: 'p', v: 'String 是 Redis 最基础、使用最多的类型，一个键最多存 512MB。常用命令包括 SET、GET、SETEX、SETNX、INCR、DECR、APPEND、MSET、MGET 等。' },
        { t: 'code', lang: 'bash', label: '示例：String 常用命令', v: '# 设置与获取\nSET name "CodeHub"\nGET name\n\n# 设置键并指定 60 秒过期（等价于 SET + EXPIRE）\nSET code:1234 "8899" EX 60\n\n# 不存在才设置，常用于分布式锁，返回 1 成功 0 失败\nSET lock:order:1001 "1" NX EX 10\n\n# 批量设置与批量获取\nMSET k1 "v1" k2 "v2" k3 "v3"\nMGET k1 k2 k3\n\n# 自增与自减：文章阅读量、点赞数\nSET article:views 100\nINCR article:views        # 101\nINCRBY article:views 10   # 111\nDECR article:views        # 110\n\n# 追加内容，返回追加后的长度\nAPPEND name " 2024"' },
        { t: 'h2', v: 'Hash 哈希' },
        { t: 'p', v: 'Hash 适合存储对象：一个 key 代表一个对象，field 代表对象的属性。相比把对象序列化成 JSON 存成一个 String，Hash 可以单独读写某个字段，修改昵称时不必把整个对象读出来再写回去。' },
        { t: 'code', lang: 'bash', label: '示例：Hash 常用命令', v: '# 设置对象的多个字段\nHSET user:1001 name "张三" age 18 city "北京"\n\n# 获取单个字段 / 多个字段\nHGET user:1001 name\nHMGET user:1001 name age\n\n# 获取所有字段和值\nHGETALL user:1001\n\n# 判断字段是否存在，删除字段\nHEXISTS user:1001 age\nHDEL user:1001 city\n\n# 字段自增\nHINCRBY user:1001 age 1\n\n# 只获取所有字段名 / 字段数量\nHKEYS user:1001\nHLEN user:1001' },
        { t: 'h2', v: 'List 列表' },
        { t: 'p', v: 'List 是一个有序、可重复的字符串列表，底层是双向链表结构，支持头尾插入删除，时间复杂度都是 O(1)。L 开头代表 Left，R 开头代表 Right。常用作简单消息队列：生产者 LPUSH，消费者 BRPOP。' },
        { t: 'code', lang: 'bash', label: '示例：List 常用命令', v: '# 从左边插入元素\nLPUSH news:list "新闻1" "新闻2" "新闻3"\n\n# 从右边插入元素\nRPUSH news:list "新闻4"\n\n# 查看指定范围的元素（0 到 -1 表示全部）\nLRANGE news:list 0 -1\n\n# 弹出左边 / 右边第一个元素\nLPOP news:list\nRPOP news:list\n\n# 阻塞式弹出：队列为空时最多等待 5 秒\nBRPOP news:list 5\n\n# 查看列表长度\nLLEN news:list\n\n# 按下标获取元素\nLINDEX news:list 0' },
        { t: 'h2', v: 'Set 集合' },
        { t: 'p', v: 'Set 是无序且自动去重的集合，支持交集（SINTER）、并集（SUNION）、差集（SDIFF）运算，非常适合做标签、去重和共同好友这类需求。' },
        { t: 'code', lang: 'bash', label: '示例：Set 常用命令', v: '# 添加元素，重复元素自动忽略\nSADD user:1001:tags "Java" "Redis" "MySQL"\nSADD user:1002:tags "Redis" "Python"\n\n# 查看集合所有元素\nSMEMBERS user:1001:tags\n\n# 判断元素是否存在、集合元素个数\nSISMEMBER user:1001:tags "Redis"\nSCARD user:1001:tags\n\n# 交集：两个用户共同的标签\nSINTER user:1001:tags user:1002:tags\n\n# 并集与差集\nSUNION user:1001:tags user:1002:tags\nSDIFF user:1001:tags user:1002:tags\n\n# 随机抽取 1 个元素（抽奖）\nSRANDMEMBER user:1001:tags 1' },
        { t: 'h2', v: 'ZSet 有序集合' },
        { t: 'p', v: 'ZSet 在 Set 的基础上给每个元素关联了一个 double 类型的分数 score，元素按 score 从小到大排序，分数相同则按字典序排列。它底层使用跳表加哈希表，既支持按分数排序，也支持 O(1) 查找元素分数，是排行榜的标准实现。' },
        { t: 'code', lang: 'bash', label: '示例：ZSet 常用命令', v: '# 添加元素及分数\nZADD rank:2024 95 "张三" 88 "李四" 99 "王五"\n\n# 按分数从高到低取前 2 名（排行榜）\nZREVRANGE rank:2024 0 1 WITHSCORES\n\n# 按分数从低到高查询\nZRANGE rank:2024 0 -1 WITHSCORES\n\n# 给某个成员加分\nZINCRBY rank:2024 5 "李四"\n\n# 查询成员排名（从低到高，从 0 开始）\nZRANK rank:2024 "张三"\n\n# 统计分数区间内的成员数量\nZCOUNT rank:2024 90 100\n\n# 删除成员\nZREM rank:2024 "张三"' },
        { t: 'h2', v: '如何选择数据类型' },
        { t: 'ul', v: ['存一个对象整体，且经常整体读写：用 String 存 JSON。', '存一个对象，但经常只改其中某个字段：用 Hash。', '需要顺序、可重复、从头尾进出：用 List。', '需要去重、求交集并集：用 Set。', '需要按分数排序、排名：用 ZSet。', '需要统计海量去重基数：用 HyperLogLog；需要布尔统计：用 Bitmap。'] },
        { t: 'tip', v: '<b>小提示：</b>Hash 的 field 数量超过 512 个或单个 value 超过 64 字节时，编码会从 listpack 变成 hashtable，内存占用明显增加。如果一个对象字段特别多，建议拆分成多个 Hash 或改用其他存储方式。' }
      ],
      quiz: [
        { q: '要实现文章阅读量统计，每阅读一次加 1，最合适的类型和命令是？', options: ['String，INCR', 'Hash，HGET', 'List，LPUSH', 'Set，SADD'], answer: 0, explain: 'INCR 是原子自增命令，并发下不会丢失计数，是计数器场景的标准做法。' },
        { q: '要存储一个用户对象，并且经常只需要修改其中的昵称字段，最合适的类型是？', options: ['String 存 JSON', 'Hash', 'List', 'ZSet'], answer: 1, explain: 'Hash 可以用 HSET 单独修改某个字段，不必像 JSON 字符串那样整体读取、修改、再写回。' },
        { q: '实现游戏排行榜（按分数从高到低取前 10 名），应该使用哪种数据类型？', options: ['List', 'Set', 'ZSet', 'Hash'], answer: 2, explain: 'ZSet 的每个元素带有 score，ZREVRANGE key 0 9 WITHSCORES 可以按分数降序取前 10 名。' }
      ]
    },
    {
      id: 'redis3', title: '常用命令与键管理', duration: '16 分钟',
      intro: '除了读写数据，键的过期、删除、类型判断与内存淘汰同样是日常运维的高频操作。本章梳理键管理命令、过期与淘汰策略，以及 Redis 事务与管道。',
      content: [
        { t: 'h2', v: '键的通用命令' },
        { t: 'p', v: '无论值是什么类型，所有键都支持一组通用命令，用于判断类型、检查是否存在、设置过期时间、重命名与删除。' },
        { t: 'table', head: ['命令', '作用', '示例'], rows: [['KEYS pattern', '查找匹配的键，生产环境慎用', 'KEYS user:*'], ['SCAN cursor', '游标式增量遍历键，生产环境推荐', 'SCAN 0 MATCH user:* COUNT 10'], ['EXISTS key', '判断键是否存在，返回 1 或 0', 'EXISTS name'], ['TYPE key', '返回值的数据类型', 'TYPE user:1001'], ['DEL key', '同步删除键，大键会阻塞主线程', 'DEL name'], ['UNLINK key', '异步删除，后台线程释放内存，推荐', 'UNLINK big:key'], ['EXPIRE key 秒', '设置过期时间（秒）', 'EXPIRE code:1234 60'], ['PEXPIRE key 毫秒', '设置过期时间（毫秒）', 'PEXPIRE code:1234 60000'], ['TTL key / PTTL key', '查看剩余过期时间，-1 永不过期，-2 键不存在', 'TTL code:1234'], ['PERSIST key', '移除过期时间，变成永久键', 'PERSIST code:1234'], ['RENAME old new', '重命名键', 'RENAME a b'], ['DBSIZE', '返回当前库中键的总数', 'DBSIZE'], ['FLUSHDB / FLUSHALL', '清空当前库 / 清空所有库，极其危险', 'FLUSHDB ASYNC']] },
        { t: 'warn', v: '<b>注意：</b>KEYS * 会遍历整个数据库并一次性返回所有键，数据量大时会阻塞 Redis 主线程导致服务卡顿，生产环境禁止使用，请改用 SCAN 游标分批遍历。同样，FLUSHALL 会清空所有数据，执行前务必确认连接的是哪个实例。' },
        { t: 'h2', v: '过期时间的设置与查询' },
        { t: 'code', lang: 'bash', label: '示例：键过期与键管理', v: '# 设置键并指定 30 秒后过期\nSET sms:13800000000 "123456" EX 30\nTTL sms:13800000000      # 返回剩余秒数，例如 28\n\n# 单独设置过期时间（单位秒）\nEXPIRE name 60\n\n# 查看剩余毫秒\nPTTL name\n\n# 取消过期，变永久键\nPERSIST name\n\n# 查看键的类型与是否存在\nTYPE user:1001\nEXISTS user:1001\n\n# 遍历所有 user 开头的键（生产可用）\nSCAN 0 MATCH user:* COUNT 100\n\n# 查看当前库键数量与服务器信息\nDBSIZE\nINFO memory' },
        { t: 'h2', v: 'Redis 的过期删除策略' },
        { t: 'p', v: 'Redis 不会在键过期时立刻释放内存，而是采用“惰性删除 + 定期删除”的组合策略：惰性删除是在访问键时才检查是否过期，过期则删除；定期删除是每 100 毫秒随机抽查一部分设置了过期时间的键，删除其中已过期的。两者结合在 CPU 与内存之间取得平衡，但极端情况下仍可能有大量过期键没被清理，所以还需要配合内存淘汰策略。' },
        { t: 'h2', v: '内存淘汰策略 maxmemory-policy' },
        { t: 'table', head: ['策略', '说明'], rows: [['noeviction', '默认值，内存不足时写入报错，不淘汰任何数据'], ['allkeys-lru', '所有键中淘汰最近最少使用的（最常用，适合纯缓存）'], ['allkeys-lfu', '所有键中淘汰使用频率最低的（Redis 4.0+，适合有热点数据）'], ['allkeys-random', '所有键中随机淘汰'], ['volatile-lru', '只在设置了过期时间的键中淘汰最近最少使用的'], ['volatile-lfu', '只在设置了过期时间的键中淘汰使用频率最低的'], ['volatile-random', '只在设置了过期时间的键中随机淘汰'], ['volatile-ttl', '只在设置了过期时间的键中淘汰剩余存活时间最短的']] },
        { t: 'code', lang: 'bash', label: '示例：配置内存上限与淘汰策略', v: '# 查看当前最大内存和淘汰策略\nCONFIG GET maxmemory\nCONFIG GET maxmemory-policy\n\n# 动态设置：最大 2GB，使用 allkeys-lru 淘汰策略\nCONFIG SET maxmemory 2gb\nCONFIG SET maxmemory-policy allkeys-lru\n\n# 查看内存使用情况\nINFO memory\n\n# 查看大键（需开启 --bigkeys 参数在终端执行）\n# redis-cli --bigkeys' },
        { t: 'h2', v: '数据库切换与事务' },
        { t: 'p', v: 'Redis 默认有 16 个逻辑库，用 SELECT 切换。Redis 的事务通过 MULTI 开启、命令入队、EXEC 一次性顺序执行，期间不会被其他客户端命令插入。但它不支持回滚：如果入队时语法错误，EXEC 会放弃整个事务；如果运行时出错（例如对字符串执行 LPUSH），错误命令失败但其他命令仍会执行。WATCH 可以监视某个键，若在 EXEC 前该键被其他客户端修改，事务会被取消，实现乐观锁。' },
        { t: 'code', lang: 'bash', label: '示例：事务与乐观锁', v: '# 切换数据库\nSELECT 1\n\n# 开启事务，命令进入队列\nMULTI\nSET account:a 100\nINCRBY account:a 50\nGET account:a\n\n# 执行事务，按顺序返回每条命令的结果\nEXEC\n\n# 取消事务\nDISCARD\n\n# 乐观锁：监视余额，若期间被改动则 EXEC 返回 nil\nWATCH account:a\nMULTI\nDECRBY account:a 50\nEXEC' },
        { t: 'h2', v: '管道 Pipeline' },
        { t: 'p', v: 'Redis 每次命令都要一次网络往返（RTT）。批量执行 1000 条命令就要 1000 次往返，网络延迟会拖慢整体速度。Pipeline 允许客户端一次性发送多条命令，服务端按顺序执行后一次性返回结果，能把耗时从“1000 次 RTT”降到“1 次 RTT”。注意 Pipeline 不保证原子性，它只是减少网络往返的批量技术。' },
        { t: 'code', lang: 'bash', label: '示例：redis-cli 中使用管道', v: '# 把命令写入文件，通过管道批量执行（终端命令）\n# cat cmds.txt | redis-cli --pipe\n\n# 在交互式客户端中也可以用 --pipe 模式，或用 --bigkeys 等内置脚本\nredis-cli --stat\nredis-cli --latency' },
        { t: 'tip', v: '<b>小提示：</b>删除大 key 时不要用 DEL。一个包含百万元素的 Hash 或 List 执行 DEL 会阻塞主线程数秒，应改用 UNLINK 让后台线程异步释放内存；同时可以在 redis.conf 中开启 lazyfree 相关配置。' }
      ],
      quiz: [
        { q: '生产环境中要遍历所有以 user: 开头的键，推荐的做法是？', options: ['KEYS user:*', 'SCAN 游标配合 MATCH user:* 分批遍历', 'HGETALL user:*', 'FLUSHALL 后重新写入'], answer: 1, explain: 'KEYS 会一次性遍历全库并阻塞主线程，生产环境应使用 SCAN 游标分批遍历，避免阻塞。' },
        { q: '执行 TTL key 返回 -1 表示？', options: ['键不存在', '键存在但没有设置过期时间（永久有效）', '键已过期', '键剩余 1 秒过期'], answer: 1, explain: 'TTL 返回 -1 表示键存在且未设置过期时间；返回 -2 表示键不存在；返回正数表示剩余秒数。' },
        { q: 'Redis 的过期删除策略是？', options: ['只使用定时删除，每个键到期立即删', '惰性删除 + 定期删除', '只使用 LRU 淘汰', '过期后由客户端主动通知删除'], answer: 1, explain: 'Redis 结合惰性删除（访问时检查）与定期删除（周期随机抽查）处理过期键，兼顾 CPU 与内存。' }
      ]
    },
    {
      id: 'redis4', title: '持久化与主从 / 哨兵 / 集群', duration: '18 分钟',
      intro: '数据放在内存里，服务器重启怎么办？本章讲解 RDB 与 AOF 两种持久化方式，以及主从复制、哨兵和集群三种高可用架构，让你理解 Redis 如何在生产环境中保证数据安全与服务可用。',
      content: [
        { t: 'h2', v: '为什么需要持久化' },
        { t: 'p', v: 'Redis 的数据在内存中，一旦进程崩溃或服务器断电，内存中的数据就会全部丢失。持久化就是把内存中的数据以某种形式写入磁盘，重启后重新加载恢复。Redis 提供 RDB 与 AOF 两种方式，Redis 4.0 之后还支持两者结合的混合持久化。' },
        { t: 'h2', v: 'RDB 快照持久化' },
        { t: 'p', v: 'RDB 是在指定时间间隔内把当前内存中的数据集快照写入二进制文件 dump.rdb。它由 fork 出的子进程完成，主进程不参与 IO，因此对性能影响小，恢复大数据集时速度也远快于 AOF。缺点是两次快照之间如果宕机，会丢失这段时间内的数据。' },
        { t: 'code', lang: 'bash', label: '示例：RDB 配置与命令', v: '# redis.conf 中的 RDB 配置\n# save 900 1     900 秒内有 1 个键被修改就触发\n# save 300 10    300 秒内有 10 个键被修改就触发\n# save 60 10000  60 秒内有 10000 个键被修改就触发\n# dbfilename dump.rdb\n# dir ./           持久化文件保存目录\n\n# 手动触发保存（阻塞主进程，不推荐线上使用）\nSAVE\n\n# 手动触发后台保存（fork 子进程，推荐）\nBGSAVE\n\n# 查看最近一次保存的时间戳与状态\nLASTSAVE\nINFO persistence' },
        { t: 'h2', v: 'AOF 追加文件持久化' },
        { t: 'p', v: 'AOF（Append Only File）以日志的形式记录每一条写命令，重启时重新执行这些命令来恢复数据。AOF 默认每秒同步一次（appendfsync everysec），最多丢失 1 秒数据。随着命令不断追加，文件会越来越大，Redis 通过 AOF 重写（BGREWRITEAOF）把命令压缩成能恢复当前数据的最小命令集。' },
        { t: 'table', head: ['appendfsync 配置', '说明', '数据安全性'], rows: [['always', '每条写命令都同步到磁盘', '最安全，性能最差'], ['everysec', '每秒同步一次（默认）', '最多丢失 1 秒数据，性能与安全兼顾'], ['no', '完全交给操作系统决定', '性能最好，可能丢失较多数据']] },
        { t: 'code', lang: 'bash', label: '示例：AOF 配置与重写', v: '# redis.conf 中的 AOF 配置\n# appendonly yes\n# appendfilename "appendonly.aof"\n# appendfsync everysec\n# auto-aof-rewrite-percentage 100\n# auto-aof-rewrite-min-size 64mb\n\n# 运行时动态开启 AOF\nCONFIG SET appendonly yes\n\n# 手动触发 AOF 重写\nBGREWRITEAOF\n\n# 查看 AOF 是否开启\nCONFIG GET appendonly\nINFO persistence' },
        { t: 'h2', v: 'RDB 与 AOF 对比' },
        { t: 'table', head: ['对比项', 'RDB', 'AOF'], rows: [['数据形式', '二进制快照', '追加的命令日志'], ['恢复速度', '快', '慢，需逐条重放命令'], ['数据安全', '可能丢失两次快照间的数据', 'everysec 最多丢 1 秒，更安全'], ['文件体积', '小，压缩存储', '大，重写后才变小'], ['对性能影响', 'fork 时短暂阻塞', '每秒刷盘有轻微开销'], ['适用场景', '可容忍少量数据丢失、追求恢复速度', '对数据安全要求高']] },
        { t: 'p', v: '实际生产中推荐同时开启两者（Redis 4.0 起默认开启 aof-use-rdb-preamble 混合持久化）：AOF 重写时把当前数据以 RDB 格式写入文件开头，之后的增量命令以 AOF 格式追加，重启时先加载 RDB 部分再重放 AOF 部分，兼顾了恢复速度与数据安全。' },
        { t: 'h2', v: '主从复制' },
        { t: 'p', v: '主从架构中，主节点（master）负责读写，从节点（slave / replica）只读，主节点把写命令异步同步给从节点。主从复制实现了读写分离、数据备份和故障恢复基础，但主节点挂了需要人工切换，于是有了哨兵。' },
        { t: 'code', lang: 'bash', label: '示例：主从复制配置', v: '# 在从节点的 redis.conf 中配置主节点地址\n# replicaof 192.168.1.100 6379\n# masterauth 123456\n# replica-read-only yes\n\n# 运行时动态设置主从关系（连接从节点后执行）\nREPLICAOF 192.168.1.100 6379\n\n# 查看主从角色与连接状态\nINFO replication\n\n# 取消主从关系，从节点变成独立主节点\nREPLICAOF NO ONE' },
        { t: 'h2', v: '哨兵 Sentinel' },
        { t: 'p', v: '哨兵是一个独立的进程，持续监控主从节点的运行状态。当主节点被多数哨兵判定为客观下线后，哨兵集群会通过 Raft 类算法选出一个领头哨兵，从从节点中挑选数据最全的一个升级为主节点，并通知其他从节点和客户端切换，实现自动故障转移。哨兵至少需要部署 3 个且为奇数个，避免误判。' },
        { t: 'code', lang: 'bash', label: '示例：sentinel.conf 配置', v: '# sentinel.conf\n# port 26379\n# sentinel monitor mymaster 192.168.1.100 6379 2\n# sentinel down-after-milliseconds mymaster 5000\n# sentinel failover-timeout mymaster 60000\n# sentinel parallel-syncs mymaster 1\n# sentinel auth-pass mymaster 123456\n\n# 启动哨兵\nredis-sentinel /etc/redis/sentinel.conf\n\n# 连接哨兵查看信息\nredis-cli -p 26379\nSENTINEL masters\nSENTINEL get-master-addr-by-name mymaster' },
        { t: 'h2', v: 'Cluster 集群' },
        { t: 'p', v: '当数据量和并发超过单机能力时，就需要 Cluster 集群做分片存储。Redis Cluster 把整个键空间划分为 16384 个哈希槽（slot），每个主节点负责一部分槽位，键通过 CRC16(key) mod 16384 计算归属槽位。集群至少需要 3 主 3 从，支持在线扩缩容和自动故障转移，但没有跨槽的多键操作和事务。' },
        { t: 'code', lang: 'bash', label: '示例：Cluster 配置', v: '# redis.conf 中开启集群模式\n# cluster-enabled yes\n# cluster-config-file nodes.conf\n# cluster-node-timeout 15000\n\n# 使用 redis-cli 创建集群：3 主 3 从\nredis-cli --cluster create \\\n  192.168.1.101:6379 192.168.1.102:6379 192.168.1.103:6379 \\\n  192.168.1.104:6379 192.168.1.105:6379 192.168.1.106:6379 \\\n  --cluster-replicas 1\n\n# 查看集群信息\nredis-cli -c -p 6379\nCLUSTER INFO\nCLUSTER NODES' },
        { t: 'tip', v: '<b>小提示：</b>主从复制默认是异步的，主节点写入成功并不代表从节点已经收到，因此 Redis 不能保证强一致，只保证最终一致。如果业务绝对不能丢数据，可以考虑开启 WAIT 命令或使用 Redis 的 min-replicas-to-write 配置，但这会牺牲部分性能。' }
      ],
      quiz: [
        { q: 'Redis 的两种持久化方式是？', options: ['RDB 与 AOF', 'binlog 与 redo log', 'RDB 与 undo log', '快照与 WAL'], answer: 0, explain: 'Redis 支持 RDB 快照与 AOF 追加日志两种持久化方式，4.0 起还支持两者结合的混合持久化。' },
        { q: 'AOF 的 appendfsync 默认配置是？', options: ['always', 'everysec', 'no', 'sync'], answer: 1, explain: '默认 everysec 每秒同步一次，性能与安全折中，最多丢失 1 秒数据；always 最安全但最慢。' },
        { q: 'Redis Cluster 把键空间划分为多少个哈希槽？', options: ['1024', '4096', '8192', '16384'], answer: 3, explain: 'Redis Cluster 共有 16384 个哈希槽，键通过 CRC16(key) mod 16384 确定所属槽位。' }
      ]
    },
    {
      id: 'redis5', title: '缓存穿透、击穿、雪崩与实战', duration: '20 分钟',
      intro: '用 Redis 做缓存后，系统会面临穿透、击穿、雪崩三类经典问题，以及缓存与数据库的一致性问题。本章讲透每个问题的成因与解决方案，并给出分布式锁的实战写法。',
      content: [
        { t: 'h2', v: '缓存工作的基本流程' },
        { t: 'p', v: '最常用的缓存模式是 Cache Aside（旁路缓存）：读数据时先查 Redis，命中直接返回；未命中则查数据库，查到后写回 Redis 再返回。写数据时先更新数据库，再删除缓存。理解这个流程是分析三大缓存问题的前提。' },
        { t: 'code', lang: 'bash', label: '示例：缓存读写命令', v: '# 读：先查缓存\nGET product:1001\n\n# 缓存未命中时查数据库，再写回缓存并设置过期时间\nSET product:1001 "{\\"id\\":1001,\\"name\\":\\"机械键盘\\",\\"price\\":299}" EX 1800\n\n# 写：先更新数据库，再删除缓存\nDEL product:1001\n\n# 删除失败时的兜底：设置较短的过期时间，保证最终一致' },
        { t: 'h2', v: '缓存穿透' },
        { t: 'p', v: '缓存穿透是指查询一个数据库中根本不存在的数据。因为缓存里没有、数据库里也没有，每次都绕过了缓存直接打到数据库。如果攻击者故意用大量不存在的 ID 发起请求，数据库就会被压垮。' },
        { t: 'ul', v: ['方案一：缓存空值。查询结果为空时，也往 Redis 写入一个空值并设置较短的过期时间（如 60 秒），后续相同请求直接命中空值返回。', '方案二：布隆过滤器。在缓存前加一层布隆过滤器，把所有存在的 ID 预先存入，查询时先判断是否存在，不存在直接拒绝。布隆过滤器有误判率但不会漏判，适合数据量大的场景。', '方案三：参数校验与限流。对明显非法的 ID（如负数、超长字符串）直接拦截，对单个 IP 做限流。'] },
        { t: 'code', lang: 'bash', label: '示例：缓存空值', v: '# 数据库查不到时，写入空字符串并设置 60 秒过期\nSET product:999999 "" EX 60\n\n# 后续请求读到空串，直接返回“商品不存在”，不再查数据库\nGET product:999999' },
        { t: 'h2', v: '缓存击穿' },
        { t: 'p', v: '缓存击穿是指某个热点 key 在过期的瞬间，大量并发请求同时未命中缓存，一起涌向数据库。它和穿透的区别在于：击穿的 key 是真实存在的热点数据，只是恰好在过期那一刻失效。' },
        { t: 'ul', v: ['方案一：互斥锁（分布式锁）。缓存未命中时，只允许一个线程抢到锁去查数据库并重建缓存，其他线程短暂等待后重试读缓存。', '方案二：逻辑过期。缓存永不设置真实过期时间，而是在 value 中存一个逻辑过期时间字段；发现逻辑过期后由一个线程异步重建缓存，其他线程先返回旧数据。', '方案三：热点数据永不过期或提前预热。对确定的热点 key 不设过期时间，由后台定时任务更新；大促前提前把热点数据加载到缓存。'] },
        { t: 'code', lang: 'bash', label: '示例：用 SET NX 实现互斥锁重建缓存', v: '# 缓存未命中时，尝试抢锁：只有设置成功（返回 OK）的线程去查数据库\nSET lock:product:1001 "1" NX EX 10\n\n# 抢到锁的线程：查数据库、写回缓存、释放锁\nSET product:1001 "{\\"id\\":1001,\\"name\\":\\"机械键盘\\"}" EX 1800\nDEL lock:product:1001\n\n# 没抢到锁的线程：休眠 50 毫秒后重新读缓存\n# 客户端伪代码：Thread.sleep(50); return getFromCache(key);' },
        { t: 'h2', v: '缓存雪崩' },
        { t: 'p', v: '缓存雪崩是指在同一时间段内，大量 key 同时过期，或者 Redis 服务本身宕机，导致所有请求瞬间落到数据库上，数据库承受不住而整体崩溃。' },
        { t: 'ul', v: ['过期时间加随机值：在基础过期时间上加一个随机数（如 1800 + 随机 0 到 300 秒），把过期时间打散。', '搭建高可用架构：使用主从 + 哨兵或 Cluster 集群，避免单机 Redis 宕机导致缓存全部不可用。', '多级缓存：本地缓存（Caffeine）+ 分布式缓存（Redis）配合，Redis 挂了还有本地缓存兜底。', '服务熔断与限流：使用 Sentinel、Hystrix 等组件对数据库访问做限流降级，保护数据库不被打死。', '缓存预热：系统上线或大促前，提前把热点数据加载到缓存，避免冷启动瞬间大量未命中。'] },
        { t: 'table', head: ['问题', '核心原因', '关键词', '主要方案'], rows: [['缓存穿透', '查询不存在的数据，缓存与数据库都没有', '数据不存在', '缓存空值、布隆过滤器、参数校验'], ['缓存击穿', '热点 key 过期瞬间大量并发打到数据库', '单个热点 key', '互斥锁、逻辑过期、热点永不过期'], ['缓存雪崩', '大量 key 同时过期或 Redis 宕机', '大面积失效', '过期时间加随机、高可用集群、多级缓存、限流降级']] },
        { t: 'h2', v: '缓存与数据库一致性' },
        { t: 'p', v: '只要缓存和数据库同时存在，就必然存在短暂不一致的窗口。常用的处理原则是：先更新数据库，再删除缓存（而不是先删缓存再更新数据库，也不是更新缓存）。如果删除缓存失败，可以通过消息队列重试；对一致性要求极高的场景，可以采用延迟双删（更新数据库前后各删一次缓存，中间延迟数百毫秒）或订阅 MySQL binlog 由 Canal 异步删除缓存。' },
        { t: 'h2', v: '实战：基于 Redis 的分布式锁' },
        { t: 'p', v: '分布式锁要满足三个条件：互斥（同一时刻只有一个客户端持有锁）、防死锁（锁必须有过期时间）、防误删（只能释放自己持有的锁）。最基础的实现是 SET key value NX EX，其中 value 存唯一标识（如 UUID + 线程 ID）。' },
        { t: 'code', lang: 'bash', label: '示例：分布式锁的加锁与释放', v: '# 加锁：NX 保证互斥，EX 10 防止死锁，value 用唯一标识防止误删别人的锁\nSET lock:stock:1001 "uuid-8f3a2b" NX EX 10\n\n# 释放锁：必须判断 value 是否是自己，再删除，用 Lua 脚本保证原子性\n# if redis.call("get", KEYS[1]) == ARGV[1] then\n#     return redis.call("del", KEYS[1])\n# else\n#     return 0\n# end\n\n# 生产环境推荐使用 Redisson 框架：\n# 它支持可重入锁、自动续期（看门狗）、公平锁、读写锁，避免手写锁的坑' },
        { t: 'warn', v: '<b>注意：</b>释放锁时必须用 Lua 脚本把“判断值”和“删除键”合并成一个原子操作。如果分成 GET 再 DEL 两步，在判断之后锁刚好过期、被另一个客户端获取，就会误删别人的锁，导致锁失效、业务出错。' },
        { t: 'tip', v: '<b>小提示：</b>缓存三大问题常被面试官连续追问，可以记住一句话串起来：“穿透查不存在（空值 + 布隆），击穿打一个热点（互斥 + 逻辑过期），雪崩倒一大片（随机过期 + 高可用 + 限流）。”' }
      ],
      quiz: [
        { q: '缓存穿透指的是哪种情况？', options: ['热点 key 过期瞬间大量并发请求打到数据库', '大量 key 同时过期导致数据库压力剧增', '查询数据库中也不存在的数据，缓存无法命中，请求直接打到数据库', 'Redis 服务宕机导致请求全部落到数据库'], answer: 2, explain: '缓存穿透的关键是“数据不存在”，缓存和数据库都查不到，请求每次都穿过缓存打数据库，可用空值缓存或布隆过滤器解决。' },
        { q: '解决缓存击穿，下列哪种方案最合适？', options: ['把所有 key 的过期时间设为永久', '对热点 key 使用互斥锁或逻辑过期，只让一个线程重建缓存', '直接关闭缓存，全部查数据库', '使用 FLUSHALL 清空缓存'], answer: 1, explain: '缓存击穿是单个热点 key 过期瞬间的并发问题，互斥锁保证只有一个线程重建缓存，逻辑过期则让其他线程先返回旧数据。' },
        { q: '为了避免大量缓存 key 在同一时刻过期引发雪崩，最直接有效的做法是？', options: ['给所有 key 设置相同的过期时间', '在基础过期时间上增加随机值，打散过期时间', '关闭持久化', '改用 KEYS * 定时检查'], answer: 1, explain: '给过期时间加随机值可以让 key 在不同时间点分散失效，避免同一时刻大面积失效。' }
      ]
    }
  ]
};
