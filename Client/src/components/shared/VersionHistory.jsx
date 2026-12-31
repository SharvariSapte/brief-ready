import { useEffect, useState } from 'react'
import api from '../../api/axios'
import Card from './Card'

export default function VersionHistory({ id, latest }) {
  const [versions, setVersions] = useState([])
  const [pick, setPick] = useState(null)
  useEffect(() => { api.get(`/projects/${id}/versions`).then((r) => setVersions(r.data.versions)).catch(() => {}) }, [id, latest])
  if (versions.length < 2) return null
  const n = pick ?? versions.length - 1
  const before = new Map(versions[n - 1].items.map((i) => [i.key, i.text]))
  const after = new Map(versions[n].items.map((i) => [i.key, i.text]))
  const changes = [
    ...[...after].filter(([k]) => !before.has(k)).map(([, t]) => ['Added', t]),
    ...[...before].filter(([k]) => !after.has(k)).map(([, t]) => ['Removed', t]),
    ...[...after].filter(([k, t]) => before.has(k) && before.get(k) !== t).map(([k, t]) => ['Modified', `${before.get(k)} → ${t}`]),
  ]
  return (
    <Card>
      <h2 className="font-bold">Version history</h2>
      <select className="my-2 w-full rounded-lg border border-lilac p-2" aria-label="Compare versions" value={n} onChange={(e) => setPick(Number(e.target.value))} className="my-2 rounded-lg border border-lilac p-2">
        {versions.slice(1).map((v, i) => <option key={v.version} value={i + 1}>Version {versions[i].version} to {v.version}</option>)}
      </select>
      {changes.length ? changes.map(([type, text], i) => <p key={i}><b>{type}:</b> {text}</p>) : <p>No requirement text changed.</p>}
    </Card>
  )
}
