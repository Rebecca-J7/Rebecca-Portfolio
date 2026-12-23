import Welcome from "@/components/Welcome";
import ProfileSection from "@/components/ProfileSection";

const Home = () => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center">
      <Welcome />
      <ProfileSection />
    </div>
  );
};

export default Home;
