import { formatDay, formatMonth, formatTime } from '../../utils/format.js'

// Newest entry first
function HistoryTable({ history, isSample }) {
  return (
    <table className="history-table">
      <thead>
        <tr>
          <th scope="col">{isSample ? 'Month' : 'Saved on'}</th>
          <th scope="col">Score</th>
          <th scope="col">Utilization</th>
          <th scope="col">Missed</th>
        </tr>
      </thead>
      <tbody>
        {history.toReversed().map((entry) => (
          <tr key={entry.id}>
            <th scope="row">
              {isSample ? formatMonth(entry.createdAt) : formatDay(entry.createdAt)}
              {!isSample && <span className="history-time">{formatTime(entry.createdAt)}</span>}
            </th>
            <td>{entry.creditScore ?? 'Not entered'}</td>
            <td>{entry.creditUtilization === null ? 'No limit' : `${entry.creditUtilization}%`}</td>
            <td>{entry.missedPayments}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default HistoryTable
