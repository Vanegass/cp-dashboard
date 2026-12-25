import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { ProfileCard } from './components/ProfileCard';
import { StatsCard } from './components/StatsCard';
import { RatingChart } from './components/RatingChart';
import { DifficultyChart } from './components/DifficultyChart';
import { TagsCard } from './components/TagsCard';
import { RandomProblemCard } from './components/RandomProblemCard';
import { DashboardSkeleton } from './components/DashboardSkeleton';
import { ErrorState } from './components/ErrorState';
import { DEFAULT_HANDLE, fetchUserDashboardData } from './services/codeforces';

const HANDLE_STORAGE_KEY = 'cf_dash_active_handle';

function getInitialHandle() {
  try {
    return localStorage.getItem(HANDLE_STORAGE_KEY) || DEFAULT_HANDLE;
  } catch {
    return DEFAULT_HANDLE;
  }
}

export default function App() {
  const [handle, setHandle] = useState(getInitialHandle);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestIdRef = useRef(0);

  const loadUser = useCallback(async (targetHandle, { forceRefresh = false } = {}) => {
    const reqId = ++requestIdRef.current;
    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchUserDashboardData(targetHandle, { forceRefresh });
      if (reqId !== requestIdRef.current) return;

      setData(result);
      setHandle(result.user.handle);
      try {
        localStorage.setItem(HANDLE_STORAGE_KEY, result.user.handle);
      } catch {
        // Ignore storage write errors
      }
    } catch (err) {
      if (reqId !== requestIdRef.current) return;
      setError(err);
      setData(null);
    } finally {
      if (reqId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const reqId = ++requestIdRef.current;

    fetchUserDashboardData(handle, { forceRefresh: false })
      .then((result) => {
        if (reqId !== requestIdRef.current) return;
        setData(result);
        setHandle(result.user.handle);
        try {
          localStorage.setItem(HANDLE_STORAGE_KEY, result.user.handle);
        } catch {
          // Ignore storage write errors
        }
      })
      .catch((err) => {
        if (reqId !== requestIdRef.current) return;
        setError(err);
        setData(null);
      })
      .finally(() => {
        if (reqId === requestIdRef.current) {
          setIsLoading(false);
        }
      });
    // Only run on initial mount; subsequent handle changes call loadUser directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChangeUser = (nextHandle) => {
    setHandle(nextHandle);
    loadUser(nextHandle, { forceRefresh: false });
  };

  const handleSync = () => {
    loadUser(handle, { forceRefresh: true });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Header
          handle={handle}
          onHandleChange={handleChangeUser}
          onSync={handleSync}
          isLoading={isLoading}
          lastUpdated={data?.lastUpdated}
          fromCache={data?.fromCache}
        />

        <main className="mt-6">
          {isLoading ? (
            <DashboardSkeleton />
          ) : error ? (
            <ErrorState error={error} onRetry={handleSync} />
          ) : data ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Row 1: Profile + Quick Stats */}
              <div className="md:col-span-5 flex flex-col">
                <div className="flex-1 flex flex-col [&>section]:flex-1">
                  <ProfileCard user={data.user} />
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col">
                <div className="flex-1 flex flex-col [&>section]:flex-1">
                  <StatsCard stats={data.stats} />
                </div>
              </div>

              {/* Row 2: Rating Line Chart + Difficulty Bar Chart */}
              <div className="md:col-span-7">
                <RatingChart
                  ratingHistory={data.ratingHistory}
                  rank={data.user.rank}
                />
              </div>

              <div className="md:col-span-5">
                <DifficultyChart
                  ratingDistribution={data.stats.ratingDistribution}
                />
              </div>

              {/* Row 3: Solved Problems by Tag */}
              <div className="md:col-span-12">
                <TagsCard
                  key={data.user.handle}
                  tagDistribution={data.stats.tagDistribution}
                  rank={data.user.rank}
                />
              </div>

              {/* Row 4: Random Unsolved Problem Picker */}
              <div className="md:col-span-12">
                <RandomProblemCard
                  key={data.user.handle}
                  solvedProblemKeys={data.stats.solvedProblemKeys}
                  userRating={data.user.rating}
                />
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
