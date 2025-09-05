import React from 'react';

const severityClasses = {
  'Critical': 'bg-severity-critical text-white',
  'High': 'bg-severity-high text-white',
  'Medium': 'bg-severity-medium text-black',
  'Low': 'bg-severity-low text-black',
};

const IssueTable = ({ issues }) => {
  if (!issues || issues.length === 0) {
    return (
      <div className="text-center p-8 bg-brand-secondary rounded-lg">
        <h2 className="text-2xl font-bold text-green-400">No Vulnerabilities Found!</h2>
        <p className="text-gray-400 mt-2">The scanner completed its run and found no issues based on the current rules.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-brand-secondary rounded-lg shadow-lg">
      <table className="min-w-full text-sm text-left text-gray-300">
        <thead className="bg-gray-800 text-xs text-gray-400 uppercase tracking-wider">
          <tr>
            <th scope="col" className="px-6 py-3">Severity</th>
            <th scope="col" className="px-6 py-3">Issue Description</th>
            <th scope="col" className="px-6 py-3">File</th>
            <th scope="col" className="px-6 py-3">Line</th>
            <th scope="col" className="px-6 py-3">Suggested Fix</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {issues.map((issue, index) => (
            <tr key={index} className="hover:bg-gray-700">
              <td className="px-6 py-4">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${severityClasses[issue.severity] || 'bg-gray-500 text-white'}`}>
                  {issue.severity}
                </span>
              </td>
              <td className="px-6 py-4 font-medium">{issue.issue}</td>
              <td className="px-6 py-4 font-mono text-cyan-400">{issue.file}</td>
              <td className="px-6 py-4 font-mono text-cyan-400">{issue.line}</td>
              <td className="px-6 py-4 text-gray-400 max-w-sm">{issue.suggestion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IssueTable;
