import { useState } from 'react'

export default function SearchBar(){
  const [q, setQ] = useState('')
    const onSubmit = e => {
        e.preventDefault()
            // client-side navigation to results page could go here
                alert('Search for: ' + q)
                  }
                    return (
                        <form onSubmit={onSubmit} className="w-full">
                              <div className="flex items-center gap-2">
                                      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search illustrations, audio, 3D assets..." className="w-full border rounded px-3 py-2" />
                                              <button className="px-3 py-2 rounded border bg-white">🔍</button>
                                                    </div>
                                                        </form>
                                                          )
                                                          }