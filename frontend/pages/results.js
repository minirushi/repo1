import { useRouter } from 'next/router';
import Link from 'next/link';
import IssueTable from '../components/IssueTable';
import { useEffect, useState } from 'react';

export default function ResultsPage() {
  const router = useRouter();
  const { data } = router.query;
  const [issues, setIssues] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (data) {
      try {
        const parsedData = JSON.parse(data);
        setIssues(parsedData);
      } catch (e) {
        setError('Failed to parse scan results. The data may be corrupted.');
        console.error(e);
      }
    }
  }, [data]);

  const totalIssues = issues ? issues.length : 0;

  return (
    <div className="min-h-screen bg-brand-primary p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Scan Results</h1>
            <p className="text-gray-400 mt-1">
              Found <span className="font-bold text-brand-accent">{totalIssues}</span> potential issue(s).
            </p>
          </div>
          <Link href="/">
            <a className="bg-brand-accent text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              Scan Again
            </a>
          </Link>
        </div>

        {error && <p className="text-center text-red-400 bg-brand-secondary p-4 rounded-md">{error}</p>}

        {issues === null && !error && <p className="text-center text-gray-400">Loading results...</p>}

        {issues !== null && !error && <IssueTable issues={issues} />}
      </div>
    </div>
  );
}
