import { mockProducts } from '../utils/mock-data'

export default function Dashboard(){
  return (
      <div>
            <h1 className="text-2xl font-bold">Artist Dashboard</h1>
                  <p className="text-slate-600 mt-2">Upload new works, manage listings and see stats.</p>

                        <div className="mt-6 grid md:grid-cols-2 gap-6">
                                <div className="border rounded-lg p-4">
                                          <h3 className="font-semibold mb-2">Quick upload</h3>
                                                    <form action="/api/upload" method="post" encType="multipart/form-data">
                                                                <input name="title" placeholder="Title" className="w-full border rounded px-2 py-1 mb-2" />
                                                                            <input name="price" placeholder="Price" className="w-full border rounded px-2 py-1 mb-2" />
                                                                                        <input type="file" name="file" className="w-full mb-2" />
                                                                                                    <button className="px-3 py-2 rounded bg-accent text-white">Upload</button>
                                                                                                              </form>
                                                                                                                      </div>

                                                                                                                              <div className="border rounded-lg p-4">
                                                                                                                                        <h3 className="font-semibold mb-2">Your listings</h3>
                                                                                                                                                  <div className="grid gap-3">
                                                                                                                                                              {mockProducts.map(p => (
                                                                                                                                                                            <div key={p.id} className="flex items-center justify-between border rounded p-2">
                                                                                                                                                                                            <div>
                                                                                                                                                                                                              <div className="font-semibold">{p.title}</div>
                                                                                                                                                                                                                                <div className="text-xs text-slate-500">{p.category} — ${p.price}</div>
                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                <div className="flex gap-2">
                                                                                                                                                                                                                                                                                  <button className="px-2 py-1 rounded border text-sm">Edit</button>
                                                                                                                                                                                                                                                                                                    <button className="px-2 py-1 rounded bg-red-100 text-sm">Delete</button>
                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                              ))}
                                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                            )
                                                                                                                                                                                                                                                                                                                                                                            }