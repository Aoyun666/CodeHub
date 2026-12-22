/* ================= MySQL 数据库 课程 ================= */
window.COURSES = window.COURSES || {};
window.COURSES.mysql = {
  id: 'mysql',
  name: 'MySQL 数据库',
  badge: 'MySQL',
  group: 'other',
  cat: 'db',
  desc: '从零掌握 MySQL：建库建表、增删改查、约束与索引、事务与备份，打牢后端数据存储基本功。',
  level: '零基础 → 实战',
  chapters: [
    {
      id: 'mysql1', title: '数据库基础与 MySQL 简介', duration: '15 分钟',
      intro: '数据是应用的根。本章带你认识数据库、DBMS 与 SQL 的关系，了解 MySQL 的定位与特点，并动手完成第一次查询与建库。',
      content: [
        { t: 'h2', v: '为什么需要数据库' },
        { t: 'p', v: '把数据直接存在文本文件里，很快就会遇到查询慢、多人同时写会冲突、断电丢数据、权限无法控制等问题。数据库系统就是为了解决这些问题而生的：它把数据按结构组织起来，提供统一的查询语言、并发控制、事务保证与安全机制。' },
        { t: 'table', head: ['术语', '英文', '说明'], rows: [['数据库', 'DataBase (DB)', '按一定结构组织、存储数据的仓库'], ['数据库管理系统', 'DBMS', '管理数据库的软件，如 MySQL、Oracle、SQL Server'], ['数据库系统', 'DBS', 'DB + DBMS + 应用 + 人员 + 硬件的整体'], ['SQL', 'Structured Query Language', '访问关系型数据库的标准语言']] },
        { t: 'h2', v: '关系型数据库的核心概念' },
        { t: 'ul', v: ['表（Table）：数据以二维表格的形式存放，如 users 表、orders 表。', '行（Row / Record）：表中的一条记录，代表一个实体，如一个用户。', '列（Column / Field）：表中的字段，代表实体的一个属性，如 name、age。', '主键（Primary Key）：唯一标识一行数据的字段，不能重复、不能为空。', '外键（Foreign Key）：引用另一张表的主键，用来建立表与表之间的关系。'] },
        { t: 'p', v: '关系型数据库通过“表 + 关系”来建模，多张表之间通过主键和外键关联，这正是它区别于 Redis 这类键值数据库的最大特点。' },
        { t: 'img', src: 'img/mysql/mysql-rdbms.png', alt: '关系型数据库：数据以二维表存放，表与表之间可以关联', cap: '关系型数据库：数据以二维表存放，表与表之间可以关联' },
        { t: 'h2', v: 'MySQL 简介' },
        { t: 'p', v: 'MySQL 由瑞典 MySQL AB 公司开发，后被 Sun 收购，再被 Oracle 收购，是目前全球使用最广泛的开源关系型数据库。它体积小、速度快、成本低，Linux + Apache + MySQL + PHP 曾是最经典的中小网站组合。' },
        { t: 'table', head: ['版本', '说明'], rows: [['MySQL 5.7', '经典稳定版本，很多老项目仍在使用'], ['MySQL 8.0', '当前主流版本，默认字符集 utf8mb4，支持窗口函数、CTE、JSON 增强'], ['MariaDB', 'MySQL 作者主导的分支，语法高度兼容']] },
        { t: 'h2', v: '第一次查询与建库' },
        { t: 'p', v: '在命令行使用 mysql 客户端连接服务器，连接成功后就可以执行 SQL 语句。每条 SQL 语句以英文分号结尾，关键字不区分大小写，但建议关键字大写、表名和字段名小写。' },
        { t: 'code', lang: 'sql', label: '连接与建库示例', v: '-- 查看 MySQL 版本\nSELECT VERSION();\n\n-- 查看当前服务器上的所有数据库\nSHOW DATABASES;\n\n-- 创建数据库并指定字符集\nCREATE DATABASE IF NOT EXISTS shop DEFAULT CHARSET utf8mb4;\n\n-- 进入 shop 数据库\nUSE shop;\n\n-- 查看当前所在数据库\nSELECT DATABASE();' },
        { t: 'tip', v: '<b>小提示：</b>字符集推荐统一使用 utf8mb4，它是 utf8 的超集，能完整存储中文和 emoji 表情，避免以后出现乱码再返工改表。' }
      ],
      quiz: [
        { q: '在关系型数据库中，唯一标识表中一行数据的字段（或字段组合）称为？', options: ['外键', '主键', '索引', '视图'], answer: 1, explain: '主键（PRIMARY KEY）用于唯一标识一行记录，值不能重复也不能为 NULL；外键用于关联另一张表。' },
        { q: '下列哪条命令用于查看当前 MySQL 服务器上有哪些数据库？', options: ['SHOW TABLES;', 'SHOW DATABASES;', 'SELECT DATABASES;', 'LIST DATABASES;'], answer: 1, explain: 'SHOW DATABASES 列出所有数据库；SHOW TABLES 列出当前库中的表。' },
        { q: 'MySQL 8.0 中推荐使用的字符集是？', options: ['gbk', 'latin1', 'utf8mb4', 'ascii'], answer: 2, explain: 'utf8mb4 是真正的 UTF-8 实现，能存储中文与 emoji，是 MySQL 8.0 的默认字符集。' }
      ]
    },
    {
      id: 'mysql2', title: 'SQL 基础：增删改查', duration: '18 分钟',
      intro: '增删改查是数据库操作的核心。本章从 SQL 语言分类讲起，系统练习 INSERT、SELECT、UPDATE、DELETE 四大语句，以及条件筛选、排序分页和聚合统计。',
      content: [
        { t: 'h2', v: 'SQL 语言分类' },
        { t: 'p', v: 'SQL 按功能分为五类，日常开发接触最多的是 DDL、DML 和 DQL，面试也经常考察它们的区别。' },
        { t: 'table', head: ['分类', '全称', '作用', '代表语句'], rows: [['DDL', 'Data Definition Language', '定义数据库、表结构', 'CREATE、ALTER、DROP、TRUNCATE'], ['DML', 'Data Manipulation Language', '操作表中的数据', 'INSERT、UPDATE、DELETE'], ['DQL', 'Data Query Language', '查询数据', 'SELECT'], ['DCL', 'Data Control Language', '权限控制', 'GRANT、REVOKE'], ['TCL', 'Transaction Control Language', '事务控制', 'BEGIN、COMMIT、ROLLBACK']] },
        { t: 'h2', v: '准备一张学生表' },
        { t: 'p', v: '先建一张 students 表并插入几条测试数据，后面的查询都基于它。' },
        { t: 'code', lang: 'sql', label: '建表与插入', v: 'CREATE TABLE students (\n    id INT PRIMARY KEY AUTO_INCREMENT,\n    name VARCHAR(20) NOT NULL,\n    gender CHAR(1),\n    age INT,\n    score DECIMAL(5, 2),\n    city VARCHAR(20)\n);\n\nINSERT INTO students (name, gender, age, score, city) VALUES\n(\'张三\', \'男\', 18, 88.50, \'北京\'),\n(\'李四\', \'女\', 19, 92.00, \'上海\'),\n(\'王五\', \'男\', 20, 76.50, \'北京\'),\n(\'赵六\', \'女\', 18, 95.00, \'广州\');' },
        { t: 'h2', v: '查询 SELECT' },
        { t: 'p', v: 'SELECT 的基本结构是：SELECT 字段列表 FROM 表名 WHERE 条件 ORDER BY 排序字段 LIMIT 起始索引, 条数。星号代表所有字段，但生产环境建议写明需要的字段名，避免传输无用数据。' },
        { t: 'code', lang: 'sql', label: '基础查询示例', v: '-- 查询所有学生\nSELECT * FROM students;\n\n-- 只查姓名和成绩，并给列起别名\nSELECT name AS 姓名, score AS 成绩 FROM students;\n\n-- 条件查询：北京且成绩大于 80 的学生\nSELECT name, score FROM students WHERE city = \'北京\' AND score > 80;\n\n-- 模糊查询：姓张的学生\nSELECT name FROM students WHERE name LIKE \'张%\';\n\n-- 范围与集合查询\nSELECT name, age FROM students WHERE age BETWEEN 18 AND 19;\nSELECT name, city FROM students WHERE city IN (\'北京\', \'上海\');\n\n-- 排序 + 分页：按成绩降序，取前 2 名\nSELECT name, score FROM students ORDER BY score DESC LIMIT 0, 2;' },
        { t: 'img', src: 'img/mysql/mysql-select.png', alt: 'SELECT 从表中取出需要的列', cap: 'SELECT 从表中取出需要的列' },
        { t: 'h2', v: '常用条件运算符' },
        { t: 'table', head: ['运算符', '含义', '示例'], rows: [['=', '等于', 'age = 18'], ['!=', '不等于', 'city != \'北京\''], ['大于、大于等于', '比较大小', 'score 不低于 60 分'], ['小于、小于等于', '比较大小', 'age 不超过 20 岁'], ['BETWEEN ... AND ...', '闭区间范围', 'age BETWEEN 18 AND 20'], ['IN (...)', '在列表中', 'city IN (\'北京\', \'上海\')'], ['LIKE', '模糊匹配，% 匹配任意字符，_ 匹配单个字符', 'name LIKE \'张%\''], ['IS NULL / IS NOT NULL', '判断空值', 'score IS NULL'], ['AND / OR / NOT', '逻辑组合', 'age 大于 18 且 city 等于 北京']] },
        { t: 'h2', v: '聚合函数与分组统计' },
        { t: 'p', v: '聚合函数把多行合并成一个结果，常与 GROUP BY 配合使用。WHERE 在分组前过滤行，HAVING 在分组后过滤组，WHERE 中不能使用聚合函数，HAVING 可以。' },
        { t: 'table', head: ['函数', '作用', '示例'], rows: [['COUNT()', '统计行数', 'COUNT(*)、COUNT(id)'], ['SUM()', '求和', 'SUM(score)'], ['AVG()', '求平均值', 'AVG(score)'], ['MAX() / MIN()', '求最大值 / 最小值', 'MAX(score)'], ['ROUND(x, n)', '四舍五入保留 n 位小数', 'ROUND(AVG(score), 2)'], ['IFNULL(x, y)', 'x 为 NULL 时返回 y', 'IFNULL(score, 0)']] },
        { t: 'code', lang: 'sql', label: '聚合与分组示例', v: '-- 统计学生总数、平均分、最高分\nSELECT COUNT(*) AS 总人数, AVG(score) AS 平均分, MAX(score) AS 最高分 FROM students;\n\n-- 按城市分组，统计每个城市的人数与平均分\nSELECT city, COUNT(*) AS 人数, ROUND(AVG(score), 2) AS 平均分\nFROM students\nGROUP BY city;\n\n-- 分组后筛选：平均分高于 85 的城市\nSELECT city, AVG(score) AS 平均分\nFROM students\nGROUP BY city\nHAVING AVG(score) > 85;\n\n-- 分组前先过滤：统计每个城市的男生人数\nSELECT city, COUNT(*) AS 男生人数\nFROM students\nWHERE gender = \'男\'\nGROUP BY city;' },
        { t: 'img', src: 'img/mysql/mysql-group-by.png', alt: 'GROUP BY 把相同值的行归成一组，再用聚合函数统计', cap: 'GROUP BY 把相同值的行归成一组，再用聚合函数统计' },
        { t: 'h2', v: '更新 UPDATE 与删除 DELETE' },
        { t: 'p', v: 'UPDATE 用于修改已有记录，DELETE 用于删除记录，两者都必须配合 WHERE 指定范围，否则会作用于整张表。' },
        { t: 'code', lang: 'sql', label: '修改与删除示例', v: '-- 把张三的成绩改为 90\nUPDATE students SET score = 90 WHERE name = \'张三\';\n\n-- 同时修改多个字段\nUPDATE students SET age = 20, city = \'深圳\' WHERE id = 3;\n\n-- 删除 id 为 4 的学生\nDELETE FROM students WHERE id = 4;\n\n-- 清空整张表（DDL，不可回滚，自增计数器重置）\nTRUNCATE TABLE students;' },
        { t: 'warn', v: '<b>注意：</b>UPDATE 和 DELETE 忘记写 WHERE 会修改或删除全表数据！执行前先用相同条件 SELECT 确认影响范围，重要操作前先备份数据。' },
        { t: 'tip', v: '<b>小提示：</b>分页公式为 LIMIT (页码 - 1) * 每页条数, 每页条数。例如每页 10 条查第 3 页，写法是 LIMIT 20, 10；LIMIT 10 等价于 LIMIT 0, 10。' }
      ],
      quiz: [
        { q: '下列哪条语句属于 DDL（数据定义语言）？', options: ['SELECT', 'INSERT', 'CREATE', 'GRANT'], answer: 2, explain: 'CREATE、ALTER、DROP、TRUNCATE 用于定义表结构，属于 DDL；SELECT 属于 DQL，INSERT 属于 DML，GRANT 属于 DCL。' },
        { q: '查询 students 表中成绩最高的前 3 名学生，正确的语句是？', options: ['SELECT name FROM students ORDER BY score DESC LIMIT 3;', 'SELECT name FROM students ORDER BY score ASC LIMIT 3;', 'SELECT name FROM students WHERE score = MAX(score) LIMIT 3;', 'SELECT TOP 3 name FROM students ORDER BY score;'], answer: 0, explain: '先按成绩降序 ORDER BY score DESC，再用 LIMIT 3 取前 3 条；TOP 是 SQL Server 的写法。' },
        { q: '关于 WHERE 与 HAVING 的说法，正确的是？', options: ['WHERE 在分组后过滤，HAVING 在分组前过滤', 'WHERE 中可以直接使用聚合函数', 'HAVING 用于对分组后的结果筛选，可以使用聚合函数', 'HAVING 必须和 ORDER BY 一起使用'], answer: 2, explain: 'WHERE 在分组前过滤行且不能用聚合函数；HAVING 在分组后过滤组，可以使用 COUNT、AVG 等聚合函数。' }
      ]
    },
    {
      id: 'mysql3', title: '表设计与约束', duration: '16 分钟',
      intro: '表结构是应用的骨架。本章讲解数据库三大范式、常用约束的使用方式，以及如何选择字段类型、用 ALTER TABLE 修改表结构。',
      content: [
        { t: 'h2', v: '为什么表设计很重要' },
        { t: 'p', v: '表结构一旦上线，再修改的成本非常高：老数据要迁移、代码要跟着改、还可能锁表影响线上业务。所以动手前想清楚“有哪些实体、每个实体有哪些属性、实体之间是什么关系”，是每个后端开发者的必修课。' },
        { t: 'h2', v: '数据库三大范式' },
        { t: 'table', head: ['范式', '要求', '通俗理解'], rows: [['第一范式 1NF', '每个字段都是不可再分的原子值', '一个字段只存一个值，不能存“篮球,足球”这种拼接内容'], ['第二范式 2NF', '在 1NF 基础上，非主键字段必须完全依赖整个主键', '联合主键时，字段不能只依赖其中一部分'], ['第三范式 3NF', '在 2NF 基础上，非主键字段不能依赖其他非主键字段', '部门名称不该存在员工表里，应该单独建部门表']] },
        { t: 'p', v: '实际项目中不会死守范式：为了减少多表连接、提高查询性能，适当冗余字段（反范式）是常见做法，比如订单表里冗余一份商品名称和下单时的价格。' },
        { t: 'h2', v: '常用约束' },
        { t: 'table', head: ['约束', '关键字', '作用'], rows: [['主键约束', 'PRIMARY KEY', '唯一且非空，一张表只能有一个主键'], ['自增约束', 'AUTO_INCREMENT', '整数主键自动加 1，常配合主键使用'], ['非空约束', 'NOT NULL', '字段不允许为 NULL'], ['唯一约束', 'UNIQUE', '字段值不能重复，允许为 NULL'], ['默认约束', 'DEFAULT', '不传值时使用默认值'], ['检查约束', 'CHECK', '限制取值范围，MySQL 8.0 起真正生效'], ['外键约束', 'FOREIGN KEY', '保证引用完整性，值必须存在于主表主键中']] },
        { t: 'img', src: 'img/mysql/mysql-foreign-key.png', alt: '外键约束：子表的取值必须存在于父表中', cap: '外键约束：子表的取值必须存在于父表中' },
        { t: 'h2', v: '建表实战：用户表与订单表' },
        { t: 'p', v: '下面两条建表语句覆盖了主键、自增、非空、唯一、默认、检查和外键七种约束，并显式指定 InnoDB 引擎与 utf8mb4 字符集，这是生产建表的标准姿势。' },
        { t: 'code', lang: 'sql', label: '带约束的建表语句', v: 'CREATE TABLE users (\n    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT COMMENT \'用户ID\',\n    username VARCHAR(32) NOT NULL UNIQUE COMMENT \'用户名\',\n    password CHAR(64) NOT NULL COMMENT \'密码哈希\',\n    age TINYINT UNSIGNED NOT NULL DEFAULT 0 CHECK (age BETWEEN 0 AND 150),\n    status TINYINT NOT NULL DEFAULT 1 COMMENT \'1正常 0禁用\',\n    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP\n) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT = \'用户表\';\n\nCREATE TABLE orders (\n    id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,\n    user_id INT UNSIGNED NOT NULL,\n    amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00 COMMENT \'订单金额\',\n    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,\n    CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users (id)\n) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT = \'订单表\';' },
        { t: 'h2', v: '修改表结构 ALTER TABLE' },
        { t: 'p', v: '项目迭代中经常需要加字段、改类型、加索引。ALTER TABLE 用于修改表结构，大表执行时可能锁表，建议在业务低峰期进行。' },
        { t: 'code', lang: 'sql', label: 'ALTER TABLE 示例', v: '-- 添加字段\nALTER TABLE users ADD COLUMN email VARCHAR(64) NULL COMMENT \'邮箱\';\n\n-- 修改字段类型\nALTER TABLE users MODIFY COLUMN username VARCHAR(64) NOT NULL;\n\n-- 修改字段名和类型\nALTER TABLE users CHANGE COLUMN email user_email VARCHAR(128) NOT NULL;\n\n-- 添加唯一索引\nALTER TABLE users ADD UNIQUE INDEX uk_user_email (user_email);\n\n-- 删除字段\nALTER TABLE users DROP COLUMN user_email;\n\n-- 查看建表语句\nSHOW CREATE TABLE users;' },
        { t: 'h2', v: '字段类型选择建议' },
        { t: 'table', head: ['类型', '适用场景', '注意点'], rows: [['TINYINT / INT / BIGINT', '状态、年龄、ID、数量', '按取值范围选最小够用的类型，主键常用 BIGINT UNSIGNED'], ['CHAR(n)', '定长字符串，如性别、手机号、MD5', '长度固定，查询略快于 VARCHAR'], ['VARCHAR(n)', '变长字符串，如姓名、标题', 'n 是字符数不是字节数，不要无脑写 255'], ['TEXT', '文章正文、备注等大文本', '不能设默认值，建议拆到单独扩展表'], ['DECIMAL(m, d)', '金额、价格、精确小数', '金额绝不能用 FLOAT / DOUBLE，会有精度误差'], ['DATETIME / TIMESTAMP', '创建时间、更新时间', 'DATETIME 范围更大；TIMESTAMP 带时区且最大到 2038 年'], ['DATE / TIME', '只需日期或只需时间', '按业务精度选择，避免用字符串存时间']] },
        { t: 'h2', v: '表设计实战规范' },
        { t: 'ul', v: ['表名、字段名使用小写字母加下划线（snake_case），不用拼音和中文。', '每张表都要有主键，推荐 id BIGINT UNSIGNED AUTO_INCREMENT。', '必备字段：created_at（创建时间）、updated_at（更新时间），必要时加 is_deleted 做逻辑删除。', '字段一律 NOT NULL，并给合理默认值，避免 NULL 带来的判断复杂度。', '加 COMMENT 注释，写清字段含义和枚举值，方便后来人阅读。', '外键在互联网高并发项目中常改为在应用层校验，减少数据库层的约束开销。'] },
        { t: 'tip', v: '<b>小提示：</b>面试常问“三范式”，记住一句话就够了：1NF 字段不可再分，2NF 非主键完全依赖主键，3NF 非主键不依赖其他非主键。设计时先按范式建模，再按性能需要适度反范式。' }
      ],
      quiz: [
        { q: '一张表中主键约束的特点是？', options: ['可以重复，也可以为 NULL', '唯一且不能为 NULL', '只能是字符串类型', '一张表可以定义多个主键'] , answer: 1, explain: '主键唯一且非空，一张表只能有一个主键（主键可由多列组成复合主键，但主键约束只有一个）。' },
        { q: '订单表 orders 中的 user_id 引用用户表 users 的 id，这种约束叫什么？', options: ['唯一约束', '非空约束', '外键约束', '默认约束'], answer: 2, explain: 'FOREIGN KEY 外键约束用于建立两表关联，保证 user_id 的值一定存在于 users 表中。' },
        { q: '关于第三范式（3NF），下列说法正确的是？', options: ['要求每个字段都不可再分', '要求非主键字段不能依赖于其他非主键字段', '要求表必须有自增主键', '要求表中不能出现外键'], answer: 1, explain: '3NF 在 2NF 基础上消除了传递依赖，即非主键字段只能依赖主键，不能依赖其他非主键字段。' }
      ]
    },
    {
      id: 'mysql4', title: '多表查询与连接', duration: '18 分钟',
      intro: '真实业务的数据分散在多张表里。本章讲解表与表的关系，重点掌握 INNER JOIN、LEFT JOIN、子查询与 UNION，把分散的数据拼成需要的结果。',
      content: [
        { t: 'h2', v: '多表关系' },
        { t: 'table', head: ['关系', '含义', '举例', '实现方式'], rows: [['一对一', 'A 表一行对应 B 表一行', '用户与身份证信息', '任一方设唯一外键，或主键共享'], ['一对多', 'A 表一行对应 B 表多行', '部门与员工、用户与订单', '在“多”的一方加外键'], ['多对多', 'A、B 两表互相一对多', '学生与课程、订单与商品', '新建中间表，存放双方主键']] },
        { t: 'p', v: '多表查询的本质，就是先用连接条件把有关系的行拼在一起，再做筛选、分组和排序。掌握“先找关联字段”这一步，大部分复杂查询都能拆解。' },
        { t: 'img', src: 'img/mysql/mysql-related-tables.png', alt: '多表关系：一张表通过外键引用另一张表', cap: '多表关系：一张表通过外键引用另一张表' },
        { t: 'h2', v: '准备示例数据' },
        { t: 'code', lang: 'sql', label: '部门表与员工表', v: 'CREATE TABLE dept (\n    id INT PRIMARY KEY AUTO_INCREMENT,\n    name VARCHAR(20) NOT NULL\n);\n\nCREATE TABLE emp (\n    id INT PRIMARY KEY AUTO_INCREMENT,\n    name VARCHAR(20) NOT NULL,\n    salary DECIMAL(10, 2),\n    dept_id INT\n);\n\nINSERT INTO dept (name) VALUES (\'研发部\'), (\'市场部\'), (\'财务部\');\nINSERT INTO emp (name, salary, dept_id) VALUES\n(\'张三\', 12000.00, 1),\n(\'李四\', 9000.00, 1),\n(\'王五\', 8000.00, 2),\n(\'赵六\', 7000.00, NULL);' },
        { t: 'h2', v: '内连接与左连接' },
        { t: 'p', v: 'INNER JOIN 只保留两表都能匹配上的行；LEFT JOIN 保留左表全部行，右表匹配不到的地方用 NULL 补齐；RIGHT JOIN 反过来保留右表全部行。实际开发中 LEFT JOIN 用得最多，因为“查全部 + 附带信息”的需求更常见。MySQL 不直接支持 FULL OUTER JOIN，可以用 LEFT JOIN 与 RIGHT JOIN 的结果做 UNION 来模拟。' },
        { t: 'code', lang: 'sql', label: '连接查询示例', v: '-- 内连接：只查出有部门的员工\nSELECT e.name AS 员工, d.name AS 部门, e.salary\nFROM emp e\nINNER JOIN dept d ON e.dept_id = d.id;\n\n-- 左连接：查出所有员工，没有部门的显示 NULL\nSELECT e.name AS 员工, d.name AS 部门\nFROM emp e\nLEFT JOIN dept d ON e.dept_id = d.id;\n\n-- 找出没有部门的员工\nSELECT e.name\nFROM emp e\nLEFT JOIN dept d ON e.dept_id = d.id\nWHERE d.id IS NULL;\n\n-- 自连接：查询员工及其直属领导（emp 表中有 leader_id 字段时）\n-- SELECT a.name AS 员工, b.name AS 领导\n-- FROM emp a LEFT JOIN emp b ON a.leader_id = b.id;' },
        { t: 'img', src: 'img/mysql/mysql-inner-join.png', alt: '内连接只保留两张表都匹配上的行', cap: '内连接只保留两张表都匹配上的行' },
        { t: 'img', src: 'img/mysql/mysql-left-join.png', alt: '左连接保留左表全部行，右表没匹配的补 NULL', cap: '左连接保留左表全部行，右表没匹配的补 NULL' },
        { t: 'h2', v: '子查询' },
        { t: 'p', v: '子查询是嵌套在另一条 SQL 中的查询，按返回结果可分为标量子查询（返回一个值，放在比较运算符后）、列子查询（返回一列，常配合 IN）、表子查询（返回一张临时表，放在 FROM 后）。能用 JOIN 解决的优先用 JOIN，性能通常更好。' },
        { t: 'code', lang: 'sql', label: '子查询示例', v: '-- 标量子查询：查询工资高于平均工资的员工\nSELECT name, salary FROM emp\nWHERE salary > (SELECT AVG(salary) FROM emp);\n\n-- 列子查询：查询研发部和市场部的员工\nSELECT name FROM emp\nWHERE dept_id IN (SELECT id FROM dept WHERE name IN (\'研发部\', \'市场部\'));\n\n-- EXISTS：查询有员工的部门\nSELECT name FROM dept d\nWHERE EXISTS (SELECT 1 FROM emp e WHERE e.dept_id = d.id);\n\n-- 表子查询：每个部门的最高工资\nSELECT d.name, t.max_salary\nFROM dept d\nINNER JOIN (\n    SELECT dept_id, MAX(salary) AS max_salary FROM emp GROUP BY dept_id\n) t ON d.id = t.dept_id;' },
        { t: 'img', src: 'img/mysql/mysql-subquery.png', alt: '子查询：先算内层查询，把结果交给外层使用', cap: '子查询：先算内层查询，把结果交给外层使用' },
        { t: 'h2', v: 'UNION 合并结果集' },
        { t: 'p', v: 'UNION 用于把两条查询的结果纵向合并，要求列数相同、类型兼容。UNION 会自动去重，UNION ALL 保留重复行且不排序去重，性能更好，能确定无重复时优先用 UNION ALL。' },
        { t: 'code', lang: 'sql', label: 'UNION 示例', v: '-- UNION 会去重\nSELECT name FROM emp WHERE salary > 10000\nUNION\nSELECT name FROM dept WHERE name = \'财务部\';\n\n-- 模拟全外连接：左连接与右连接结果合并\nSELECT e.name AS 员工, d.name AS 部门 FROM emp e LEFT JOIN dept d ON e.dept_id = d.id\nUNION\nSELECT e.name AS 员工, d.name AS 部门 FROM emp e RIGHT JOIN dept d ON e.dept_id = d.id;' },
        { t: 'img', src: 'img/mysql/mysql-union.png', alt: 'UNION 把两个查询的结果上下合并并去重', cap: 'UNION 把两个查询的结果上下合并并去重' },
        { t: 'h2', v: '分组统计结合连接' },
        { t: 'code', lang: 'sql', label: '部门人数与平均工资', v: 'SELECT d.name AS 部门,\n       COUNT(e.id) AS 人数,\n       IFNULL(ROUND(AVG(e.salary), 2), 0) AS 平均工资\nFROM dept d\nLEFT JOIN emp e ON d.id = e.dept_id\nGROUP BY d.id, d.name\nHAVING 人数 >= 1\nORDER BY 平均工资 DESC;' },
        { t: 'tip', v: '<b>小提示：</b>多表查询时给表起短别名（如 e、d），每个字段都加上表别名前缀，可以避免同名字段（如 id、name）冲突报错，也让 SQL 更易读、便于后续维护。' }
      ],
      quiz: [
        { q: '要查询所有员工信息，即使该员工还没有分配部门也要显示，应使用哪种连接？', options: ['INNER JOIN（emp 与 dept）', 'LEFT JOIN（emp 为左表，dept 为右表）', 'RIGHT JOIN（emp 为左表，dept 为右表）', 'CROSS JOIN'], answer: 1, explain: 'LEFT JOIN 会保留左表（emp）的全部行，右表匹配不到的部门字段显示为 NULL。' },
        { q: '查询工资高于公司平均工资的员工，正确的 WHERE 条件写法是？', options: ['WHERE salary > AVG(salary)', 'WHERE salary > (SELECT AVG(salary) FROM emp)', 'HAVING salary > AVG(salary)', 'WHERE salary > ALL(AVG(salary))'], answer: 1, explain: 'WHERE 中不能直接使用聚合函数，需要用标量子查询 (SELECT AVG(salary) FROM emp) 先算出平均工资再比较。' },
        { q: '关于 UNION 和 UNION ALL，说法正确的是？', options: ['UNION ALL 会自动去重', 'UNION 会去除重复行，UNION ALL 保留重复行且性能更好', '两者完全等价', 'UNION 只能合并三张以上的表'], answer: 1, explain: 'UNION 会对合并结果去重（隐含排序），开销更大；UNION ALL 直接拼接，不去重、速度更快。' }
      ]
    },
    {
      id: 'mysql5', title: '索引与事务', duration: '20 分钟',
      intro: '索引决定查询快不快，事务决定数据准不准。本章讲解索引的类型与 B+ 树原理、索引失效场景，以及事务的 ACID 特性与四种隔离级别。',
      content: [
        { t: 'h2', v: '为什么需要索引' },
        { t: 'p', v: '没有索引时，查询一条记录需要从第一行扫到最后一行，称为全表扫描。数据量到百万级后，一次查询可能要几秒。索引就像书的目录，数据库通过它快速定位数据位置，把查找代价从线性级降到对数级。代价是占用额外磁盘空间，并且插入、更新、删除时要同步维护索引，所以索引不是越多越好。' },
        { t: 'h2', v: '索引的分类与创建' },
        { t: 'table', head: ['索引类型', '关键字', '特点'], rows: [['主键索引', 'PRIMARY KEY', '唯一且非空，InnoDB 中表数据按主键顺序组织（聚簇索引）'], ['唯一索引', 'UNIQUE', '值不能重复，允许 NULL，可用于业务唯一校验'], ['普通索引', 'INDEX', '只加速查询，没有唯一性要求，最常用'], ['复合索引', 'INDEX (a, b, c)', '多个字段组成一个索引，遵循最左前缀原则'], ['全文索引', 'FULLTEXT', '用于文本关键词检索，中文需配合分词器']] },
        { t: 'code', lang: 'sql', label: '创建索引与查看执行计划', v: '-- 在 emp 表的 name 字段上建普通索引\nCREATE INDEX idx_emp_name ON emp (name);\n\n-- 建复合索引：部门 + 工资\nCREATE INDEX idx_emp_dept_salary ON emp (dept_id, salary);\n\n-- 查看表中的索引\nSHOW INDEX FROM emp;\n\n-- 查看 SQL 是否走索引：重点看 type 和 key 列\nEXPLAIN SELECT * FROM emp WHERE name = \'张三\';\n\n-- 删除索引\nDROP INDEX idx_emp_name ON emp;' },
        { t: 'h2', v: '索引底层为什么用 B+ 树' },
        { t: 'p', v: 'MySQL 的 InnoDB 使用 B+ 树作为索引结构。B+ 树是多路平衡搜索树：非叶子节点只存键值和指针，一个节点能放成百上千个键，树高通常只有 3 到 4 层，查任意一条数据只需 3 到 4 次磁盘 IO；所有数据都放在叶子节点，且叶子节点之间用链表相连，范围查询和排序非常高效。InnoDB 中主键索引的叶子节点直接存放整行数据，二级索引的叶子节点存放主键值，需要再回表查询。' },
        { t: 'h2', v: '索引失效的常见场景' },
        { t: 'ul', v: ['对索引列使用函数或运算，例如 WHERE YEAR(created_at) = 2024。', '模糊查询以 % 开头，例如 LIKE \'%张\'，无法利用最左前缀。', '违反最左前缀原则：复合索引 (a, b, c) 只查 b 或 c 不走索引。', '隐式类型转换：字符串字段传入数字，例如 phone = 13800000000。', '使用 OR 连接的条件中有一个字段没有索引。', '使用 != 或 NOT IN 时，优化器可能放弃索引改为全表扫描。', '数据量很小或查询结果占全表比例很大时，优化器会认为全表扫描更快。'] },
        { t: 'h2', v: '事务与 ACID' },
        { t: 'p', v: '事务是一组不可分割的 SQL 操作，要么全部成功，要么全部回滚。最经典的例子是转账：A 账户扣 1000 元、B 账户加 1000 元，两步必须同时成功。InnoDB 存储引擎支持事务，MyISAM 不支持。' },
        { t: 'table', head: ['特性', '含义', '转账场景说明'], rows: [['原子性 Atomicity', '事务是不可分割的最小单位', '扣款和加款要么都生效，要么都不生效'], ['一致性 Consistency', '事务前后数据满足业务规则', '转账前后两人总金额不变'], ['隔离性 Isolation', '并发事务之间互不干扰', '另一个事务不会看到转账的中间状态'], ['持久性 Durability', '提交后数据永久保存', '提交后即使数据库宕机数据也不丢']] },
        { t: 'code', lang: 'sql', label: '转账事务示例', v: '-- 开启事务\nBEGIN;\n\n-- A 账户扣 1000 元\nUPDATE account SET balance = balance - 1000 WHERE id = 1;\n\n-- B 账户加 1000 元\nUPDATE account SET balance = balance + 1000 WHERE id = 2;\n\n-- 两步都成功，提交事务\nCOMMIT;\n\n-- 如果中途出错（比如余额不足），回滚到事务开始前\n-- ROLLBACK;' },
        { t: 'h2', v: '事务隔离级别' },
        { t: 'table', head: ['隔离级别', '脏读', '不可重复读', '幻读', '说明'], rows: [['读未提交 READ UNCOMMITTED', '可能', '可能', '可能', '能读到别人未提交的数据，几乎不用'], ['读已提交 READ COMMITTED', '不会', '可能', '可能', 'Oracle、PostgreSQL 的默认级别'], ['可重复读 REPEATABLE READ', '不会', '不会', '基本不会', 'MySQL 默认级别，靠 MVCC 与间隙锁实现'], ['串行化 SERIALIZABLE', '不会', '不会', '不会', '事务排队执行，性能最差']] },
        { t: 'tip', v: '<b>小提示：</b>面试常问“MySQL 默认隔离级别是什么”，答案是 REPEATABLE READ（可重复读）。InnoDB 通过 MVCC（多版本并发控制）让普通查询不加锁也能实现可重复读，大幅提升并发性能；只有当前读（SELECT ... FOR UPDATE）才会加锁。' }
      ],
      quiz: [
        { q: 'InnoDB 存储引擎的索引底层使用的数据结构是？', options: ['二叉树', '红黑树', 'B+ 树', '哈希表'], answer: 2, explain: 'InnoDB 使用 B+ 树，非叶子节点只存键和指针，树矮、IO 少，叶子节点成链表便于范围查询和排序。' },
        { q: '下列哪种写法最可能导致索引失效？', options: ['WHERE id = 1', 'WHERE name LIKE \'张%\'', 'WHERE YEAR(created_at) = 2024', 'WHERE dept_id = 1 AND salary > 5000'], answer: 2, explain: '对索引列使用 YEAR() 函数会导致索引失效，应改写为范围查询：created_at >= \'2024-01-01\' AND created_at < \'2025-01-01\'。' },
        { q: '事务的四大特性不包括下列哪一项？', options: ['原子性', '一致性', '隔离性', '并发性'], answer: 3, explain: '事务的四大特性是原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）、持久性（Durability），没有“并发性”。' }
      ]
    },
    {
      id: 'mysql6', title: '视图、存储过程、备份与权限', duration: '18 分钟',
      intro: '除了增删改查，MySQL 还提供了视图、存储过程等高级对象，以及备份恢复与用户权限管理。本章带你了解这些运维必备能力。',
      content: [
        { t: 'h2', v: '视图 View' },
        { t: 'p', v: '视图是一条被保存下来的 SELECT 查询，本身不存储数据，每次查询视图时都会执行它背后的 SQL。视图可以简化复杂查询、隐藏敏感字段、提供统一的数据访问入口。视图中的数据仍然来自基表，对视图做增删改最终会作用到基表上。' },
        { t: 'code', lang: 'sql', label: '视图示例', v: '-- 创建视图：只暴露员工的非敏感信息\nCREATE OR REPLACE VIEW v_emp_info AS\nSELECT e.id, e.name, d.name AS dept_name, e.salary\nFROM emp e\nLEFT JOIN dept d ON e.dept_id = d.id;\n\n-- 像查表一样查询视图\nSELECT * FROM v_emp_info WHERE dept_name = \'研发部\';\n\n-- 查看所有视图\nSHOW FULL TABLES WHERE Table_type = \'VIEW\';\n\n-- 删除视图\nDROP VIEW IF EXISTS v_emp_info;' },
        { t: 'img', src: 'img/mysql/mysql-view.png', alt: '视图是一张虚拟表，本质是保存下来的 SELECT 语句', cap: '视图是一张虚拟表，本质是保存下来的 SELECT 语句' },
        { t: 'h2', v: '存储过程 Procedure' },
        { t: 'p', v: '存储过程是一组预编译并保存在数据库中的 SQL 语句集合，可以接收参数、包含流程控制，通过 CALL 调用。优点是一次网络传输即可执行多条语句、减少网络开销、复用逻辑；缺点是调试困难、不同数据库语法不兼容、业务逻辑分散在数据库里不易维护，互联网项目中使用较少。' },
        { t: 'code', lang: 'sql', label: '存储过程示例', v: 'DELIMITER $$\n\nCREATE PROCEDURE get_emp_by_dept(IN p_dept_id INT)\nBEGIN\n    SELECT e.name, e.salary\n    FROM emp e\n    WHERE e.dept_id = p_dept_id;\nEND $$\n\nDELIMITER ;\n\n-- 调用存储过程\nCALL get_emp_by_dept(1);\n\n-- 查看与删除\nSHOW PROCEDURE STATUS WHERE Db = \'shop\';\nDROP PROCEDURE IF EXISTS get_emp_by_dept;' },
        { t: 'h2', v: '触发器 Trigger（了解）' },
        { t: 'p', v: '触发器是在 INSERT、UPDATE、DELETE 之前或之后自动执行的 SQL 逻辑，常用于记录操作日志、自动维护汇总字段。由于触发器对应用是“隐形”的，排查问题困难，现代项目更推荐在应用层或通过消息队列处理，了解语法即可。' },
        { t: 'code', lang: 'sql', label: '触发器示例', v: 'CREATE TRIGGER trg_emp_log\nAFTER INSERT ON emp\nFOR EACH ROW\nBEGIN\n    INSERT INTO emp_log (emp_id, action, created_at)\n    VALUES (NEW.id, \'INSERT\', NOW());\nEND;\n\n-- 删除触发器\nDROP TRIGGER IF EXISTS trg_emp_log;' },
        { t: 'h2', v: '备份与恢复' },
        { t: 'p', v: 'mysqldump 是 MySQL 自带的逻辑备份工具，它把库表结构和数据导出为 SQL 文件，恢复时重新执行即可。备份策略要遵循“定期全量 + 开启 binlog 增量”的原则，并把备份文件存放在异地。' },
        { t: 'code', lang: 'sql', label: '命令行备份与恢复（在终端执行）', v: '-- 备份整个 shop 数据库（在操作系统终端执行，不是在 MySQL 命令行）\nmysqldump -u root -p shop > D:/backup/shop.sql\n\n-- 只备份表结构，不导出数据\nmysqldump -u root -p --no-data shop > D:/backup/shop_struct.sql\n\n-- 备份所有数据库\nmysqldump -u root -p --all-databases > D:/backup/all.sql\n\n-- 恢复：先建好空库，再在终端执行导入\n-- mysql -u root -p shop < D:/backup/shop.sql\n\n-- 查看 binlog 是否开启\nSHOW VARIABLES LIKE \'log_bin\';' },
        { t: 'h2', v: '用户与权限管理' },
        { t: 'table', head: ['权限', '说明'], rows: [['ALL PRIVILEGES', '所有权限，谨慎授予'], ['SELECT / INSERT / UPDATE / DELETE', '对表数据的增删改查权限'], ['CREATE / ALTER / DROP', '建表、改表、删表的 DDL 权限'], ['GRANT OPTION', '允许该用户把自己的权限授予别人'], ['USAGE', '只能连接，没有任何数据权限']] },
        { t: 'code', lang: 'sql', label: '用户与授权示例', v: '-- 创建用户，限制只能从本机登录\nCREATE USER \'dev\'@\'localhost\' IDENTIFIED BY \'Dev@123456\';\n\n-- 授予 shop 库的查询和插入权限\nGRANT SELECT, INSERT ON shop.* TO \'dev\'@\'localhost\';\n\n-- 刷新权限\nFLUSH PRIVILEGES;\n\n-- 查看用户权限\nSHOW GRANTS FOR \'dev\'@\'localhost\';\n\n-- 回收插入权限\nREVOKE INSERT ON shop.* FROM \'dev\'@\'localhost\';\n\n-- 删除用户\nDROP USER \'dev\'@\'localhost\';' },
        { t: 'tip', v: '<b>小提示：</b>生产环境不要用 root 账号连接应用，遵循“最小权限原则”：只授予业务需要的库和操作；同时设置复杂密码、限制登录主机，并定期检查 SHOW GRANTS 的授权情况。' }
      ],
      quiz: [
        { q: '视图（View）的本质是？', options: ['一张真实存储数据的表', '一条被保存下来的 SELECT 查询', '一种索引', '一种触发器'], answer: 1, explain: '视图本身不存储数据，只保存查询定义，查询视图时会执行它背后的 SELECT 语句去访问基表。' },
        { q: '在命令行备份 MySQL 数据库常用的工具是？', options: ['mysql', 'mysqldump', 'mysqladmin', 'binlog'], answer: 1, explain: 'mysqldump 是官方逻辑备份工具，把库表结构和数据导出为 SQL 文件；mysql 是客户端，用于连接和恢复。' },
        { q: '遵循最小权限原则，给应用账号授权时应该？', options: ['直接授予 ALL PRIVILEGES', '只授予业务需要的最小权限', '统一使用 root 账号连接', '不设密码方便连接'], answer: 1, explain: '最小权限原则要求只授予业务必需的操作和库，账号泄露时能把损失降到最低。' }
      ]
    }
  ]
};
