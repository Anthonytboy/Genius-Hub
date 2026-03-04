import DashboardCard from "@/components/dashboard/DashboardCard";
import { Newspaper, Users, Folder, MessageCircle,  } from "lucide-react";
import PostsTable from "@/components/posts/PostsTable"
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";


export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-between gap-5 mb-5 md:flex-row">
        <DashboardCard
          title="Users"
          count={1050}
          icon={<Users className="text-slate-500" size={72} />}
        />

        <DashboardCard
          title="Posts"
          count={180}
          icon={<Newspaper className="text-slate-500" size={72} />}
        />

        <DashboardCard
          title="Comments"
          count={210}
          icon={<MessageCircle className="text-slate-500" size={72} />}
        />

        <DashboardCard
          title="Categories"
          count={340}
          icon={<Folder className="text-slate-500" size={72} />}
        />
      </div>
      <AnalyticsChart />
      <PostsTable title='Latest Posts' limit={6} />
    </>
  );
}
