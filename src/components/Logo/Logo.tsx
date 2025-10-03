import logo from "@/assets/Symbol.svg";

export const Logo = () => {
  return (
    <div className="flex justify-center items-center gap-2">
      <img src={logo} alt="logo" />
      <h3 className="text-xs font-bold">Company</h3>
    </div>
  );
};
