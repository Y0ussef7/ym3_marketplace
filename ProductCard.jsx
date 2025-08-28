import Link from 'next/link'

export default function ProductCard({product}){
  return (
      <div className="border rounded-lg overflow-hidden">
            <div className="w-full h-44 bg-slate-100">
                    <img src={product.thumbnail} alt="thumb" className="w-full h-full object-cover product-img"/>
                          </div>
                                <div className="p-3">
                                        <div className="flex justify-between items-start">
                                                  <div>
                                                              <h3 className="font-semibold">{product.title}</h3>
                                                                          <p className="text-xs text-slate-500">by {product.author}</p>
                                                                                    </div>
                                                                                              <div className="text-right">
                                                                                                          <div className="text-sm font-bold">${product.price}</div>
                                                                                                                      <div className="text-xs text-slate-400">{product.category}</div>
                                                                                                                                </div>
                                                                                                                                        </div>
                                                                                                                                                <div className="mt-3 flex gap-2">
                                                                                                                                                          <Link href={`/products/${product.id}`}><a className="flex-1 text-center border rounded py-1 text-sm">View</a></Link>
                                                                                                                                                                    <button className="px-3 py-1 rounded bg-accent text-white text-sm">Buy</button>
                                                                                                                                                                            </div>
                                                                                                                                                                                  </div>
                                                                                                                                                                                      </div>
                                                                                                                                                                                        )
                                                                                                                                                                                        }