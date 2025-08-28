import Link from 'next/link'
import SearchBar from './SearchBar'

export default function Navbar() {
  return (
      <nav className="bg-white border-b">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                              <Link href="/">
                                          <a className="font-bold text-xl text-primary">YM3</a>
                                                    </Link>
                                                              <Link href="/">
                                                                          <a className="text-sm text-slate-600">Marketplace</a>
                                                                                    </Link>
                                                                                              <Link href="/dashboard">
                                                                                                          <a className="text-sm text-slate-600">Dashboard</a>
                                                                                                                    </Link>
                                                                                                                            </div>

                                                                                                                                    <div className="flex-1 mx-4 hidden md:block">
                                                                                                                                              <SearchBar />
                                                                                                                                                      </div>

                                                                                                                                                              <div className="flex items-center gap-3">
                                                                                                                                                                        <Link href="/login"><a className="text-sm">Sign in</a></Link>
                                                                                                                                                                                  <Link href="/signup"><a className="px-3 py-1 rounded-lg border bg-accent text-white text-sm">Create</a></Link>
                                                                                                                                                                                          </div>
                                                                                                                                                                                                </div>
                                                                                                                                                                                                    </nav>
                                                                                                                                                                                                      )
                                                                                                                                                                                                      }