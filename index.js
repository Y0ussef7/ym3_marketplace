import { mockArtists, mockProducts } from '../utils/mock-data'
import ArtistCard from '../components/ArtistCard'
import ProductCard from '../components/ProductCard'

export default function Home(){
  return (
      <div className="space-y-8">
            <section className="grid md:grid-cols-2 gap-6 items-center">
                    <div>
                              <h1 className="text-4xl font-bold">YM3 — Marketplace for digital creators</h1>
                                        <p className="mt-3 text-slate-600">Sell & buy illustrations, music loops, 3D assets and more. Simple licensing, secure payments.</p>
                                                  <div className="mt-6 flex gap-3">
                                                              <a className="px-4 py-2 rounded bg-accent text-white" href="#browse">Browse</a>
                                                                          <a className="px-4 py-2 rounded border" href="/dashboard">Open dashboard</a>
                                                                                    </div>
                                                                                            </div>
                                                                                                    <div className="grid grid-cols-2 gap-3">
                                                                                                              {mockProducts.map(p=> <ProductCard key={p.id} product={p} />)}
                                                                                                                      </div>
                                                                                                                            </section>

                                                                                                                                  <section id="browse">
                                                                                                                                          <h2 className="text-2xl font-semibold mb-4">Featured creators</h2>
                                                                                                                                                  <div className="grid md:grid-cols-3 gap-4">
                                                                                                                                                            {mockArtists.map(a => <ArtistCard key={a.id} artist={a} />)}
                                                                                                                                                                    </div>
                                                                                                                                                                          </section>

                                                                                                                                                                                <section>
                                                                                                                                                                                        <h2 className="text-2xl font-semibold mb-4">New arrivals</h2>
                                                                                                                                                                                                <div className="grid md:grid-cols-3 gap-4">
                                                                                                                                                                                                          {mockProducts.map(p => <ProductCard key={p.id} product={p} />)}
                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                        </section>
                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                              )
                                                                                                                                                                                                                              }