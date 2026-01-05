import Logout from "../module/auth/components/logout";
import { requireAuth } from "../module/auth/utils/auth-utils";

export default async function Home() {
  await requireAuth();
  return (
    <div>
      <Logout>
        <button className="flex items-center justify-center mt-4 ml-4 gap-2 px-5 py-2 border border-green-600 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all text-sm font-medium shadow-sm">
          Logout
        </button>
      </Logout>
    </div>
  );
}
