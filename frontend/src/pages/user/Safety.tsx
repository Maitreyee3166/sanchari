import Hero from "../../components/user/safety/Hero";
import WomanSafety from "../../components/user/safety/WomanSafety";
import SafetyTips from "../../components/user/safety/SafetyTips";
import Emergency from "../../components/user/safety/Emergency";

const Safety = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <Hero />

      {/* Safety Tips Section */}
      <SafetyTips />

      {/* Emergency Contacts Section */}
      <Emergency />
      
      {/* Women's Safety Section */}
      <WomanSafety />

    </main>
  );
};

export default Safety;
