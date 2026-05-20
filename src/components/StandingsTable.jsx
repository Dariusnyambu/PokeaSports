import { Link } from 'react-router-dom'
import { eplStandings } from '../data/mockData'

const formColor = { W: 'bg-green-500', D: 'bg-yellow-500', L: 'bg-red-500' }

export default function StandingsTable({ limit = 6 }) {
  const rows = eplStandings.slice(0, limit)
  return (
    <div className="bg-[#121A2B] rounded-2xl border border-white/7 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-purple-500 rounded-full" />
          <span className="font-heading text-xl text-white tracking-wide">EPL STANDINGS</span>
        </div>
        <Link to="/standings" className="text-xs text-[#00B7FF] hover:underline">Full Table</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/5 text-[#94A3B8]">
              <th className="text-left px-4 py-2 font-medium w-6">#</th>
              <th className="text-left px-2 py-2 font-medium">Team</th>
              <th className="px-2 py-2 font-medium text-center">P</th>
              <th className="px-2 py-2 font-medium text-center">W</th>
              <th className="px-2 py-2 font-medium text-center">GD</th>
              <th className="px-2 py-2 font-medium text-center">Pts</th>
              <th className="px-3 py-2 font-medium text-center hidden sm:table-cell">Form</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.pos} className={`border-b border-white/3 hover:bg-white/3 transition-colors table-row-stripe ${row.pos <= 4 ? 'border-l-2 border-l-[#00B7FF]' : ''}`}>
                <td className="px-4 py-2.5 text-[#94A3B8] font-medium">{row.pos}</td>
                <td className="px-2 py-2.5 text-white font-semibold">{row.team}</td>
                <td className="px-2 py-2.5 text-[#94A3B8] text-center">{row.played}</td>
                <td className="px-2 py-2.5 text-[#94A3B8] text-center">{row.won}</td>
                <td className="px-2 py-2.5 text-center font-semibold" style={{ color: row.gd >= 0 ? '#A3FF12' : '#f87171' }}>
                  {row.gd > 0 ? `+${row.gd}` : row.gd}
                </td>
                <td className="px-2 py-2.5 text-white font-bold text-center">{row.points}</td>
                <td className="px-3 py-2.5 hidden sm:table-cell">
                  <div className="flex gap-1 justify-center">
                    {row.form.map((f, j) => (
                      <span key={j} className={`w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] font-bold ${formColor[f]}`}>{f}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-2 flex items-center gap-3 text-xs text-[#94A3B8] border-t border-white/5">
        <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#00B7FF] rounded-full" />UCL</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 bg-orange-500 rounded-full" />UEL</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded-full" />REL</div>
      </div>
    </div>
  )
}
