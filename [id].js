import { mockArtists, mockProducts } from '../../utils/mock-data'
import { useRouter } from 'next/router'
import ProductCard from '../../components/ProductCard'

export default function ArtistPage(){
  const router = useRouter()
    const { id } = router.query
      const artist = mockArtists.find(a => a.id === id) || mockArtists[0]
        const products = mockProducts.filter(p => p.author === artist.name) || []

          return (
              <div>
                    <div className="flex items-center gap-4">
                            <img src={artist.avatar} className="w-24 h-24 rounded-full object-cover" />
                                    <div>
                                              <h1 className="text-2xl font-bold">{artist.name}</h1>
                                                        <p className="text-slate-600">{artist.bio}</p>
                                                                </div>
                                                                      </div>

                                                                            <section className="mt-6">
                                                                                    <h2 className="text-xl font-semibold">Portfolio</h2>
                                                                                            <div className="grid md:grid-cols-3 gap-4 mt-4">
                                                                                                      {products.length ? products.map(p => <ProductCard key={p.id} product={p} />) : <p className="text-slate-500">No items yet.</p>}
                                                                                                              </div>
                                                                                                                    </section>
                                                                                                                        </div>
                                                                                                                          )
                                                                                                                          }