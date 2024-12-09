const searchService = require('../services/searchService');

// 搜索产品的控制器
exports.searchProducts = async (req, res) => {
  try {
    const { query, category } = req.body; // 从请求体解析参数

    // 查询和类别至少需要提供一个
    if (!query && !category) {
      return res.status(400).json({ error: 'Query or category is required for search.' });
    }

    // 调用服务层进行搜索
    const products = await searchService.searchProducts(query, category);

    res.status(200).json(products); // 返回搜索结果
  } catch (error) {
    console.error('Error searching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};