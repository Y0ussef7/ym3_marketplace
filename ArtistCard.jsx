import Link from 'next/link'

export default function ArtistCard({artist}){
  return (
      <div className="border rounded-lg p-4 flex gap-4 items-center">
            <img src={artist.avatar} alt="avatar" className="w-16 h-16 rounded-full object-cover" />
                  <div>
                          <Link href={`/artists/${artist.id}`}><a className="font-semibold">{artist.name}</a></Link>
                                  <p className="text-xs text-slate-500">{artist.bio}</p>
                                          <p className="text-xs text-slate-400">{artist.followers} followers</p>
                                                </div>
                                                    </div>
                                                      )
                                                      }