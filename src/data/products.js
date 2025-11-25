
const categories = ['手机', '电脑', '家电', '服饰', '美妆']



const products = Array.from({ length: 200 }).map((_, i) => {
  const category = categories[i % categories.length]
  const price = 10 + ((i * 37) % 990)
  const stock = (i * 11) % 200
  return {
    id: i + 1,
    title: `${category} 商品 ${i + 1}`,
    category,
    price,
    stock,
    rating: (Math.random() * 5).toFixed(1),
    img: `https://picsum.photos/seed/local${i}/200/200`,
  }
})

export default products
