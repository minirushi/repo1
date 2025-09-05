import { useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

export default function HomePage() {
  const [file, setFile] = useState(null);
  const [repoUrl, setRepoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setRepoUrl(''); // Ensure only one input is used
  };

  const handleUrlChange = (e) => {
    setRepoUrl(e.target.value);
    setFile(null); // Ensure only one input is used
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file && !repoUrl) {
      setError('Please upload a ZIP file or provide a GitHub repository URL.');
      return;
    }

    setIsLoading(true);
    setError('');

    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    } else {
      formData.append('repoUrl', repoUrl);
    }

    try {
      const response = await axios.post('http://localhost:3001/scan', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Pass results to the results page via query params
      router.push({
        pathname: '/results',
        query: { data: JSON.stringify(response.data) },
      });

    } catch (err) {
      setError('An error occurred during the scan. Please check the backend server.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-primary p-4">
      <div className="w-full max-w-2xl bg-brand-secondary rounded-lg shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-white mb-2">Code Security Scanner</h1>
        <p className="text-center text-gray-400 mb-8">
          Upload a project ZIP or enter a public GitHub URL to scan for vulnerabilities.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <label htmlFor="file-upload" className="block text-sm font-medium text-gray-300 mb-2">
                Upload a .ZIP file
              </label>
              <input
                id="file-upload"
                type="file"
                accept=".zip"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-brand-accent file:text-white hover:file:bg-blue-700 cursor-pointer"
                disabled={!!repoUrl || isLoading}
              />
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-600"></span>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-brand-secondary px-2 text-gray-400">OR</span>
              </div>
            </div>

            <div>
              <label htmlFor="repo-url" className="block text-sm font-medium text-gray-300 mb-2">
                Enter a public GitHub Repository URL
              </label>
              <input
                id="repo-url"
                type="url"
                value={repoUrl}
                onChange={handleUrlChange}
                placeholder="https://github.com/user/repo"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-accent"
                disabled={!!file || isLoading}
              />
            </div>
          </div>

          {error && <p className="mt-6 text-center text-red-400">{error}</p>}

          <div className="mt-8">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-brand-accent text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-secondary focus:ring-brand-accent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Scanning...' : 'Scan Now'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
