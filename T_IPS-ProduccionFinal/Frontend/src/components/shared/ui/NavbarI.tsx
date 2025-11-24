interface NavbarIProps {
  isOpen: boolean;
  sidebarChange: (open: boolean) => void;
}

const NavbarI: React.FC<NavbarIProps> = ({ isOpen, sidebarChange }) => {
  return (
    <div>
      {/* Placeholder for NavbarI component */}
      <div>NavbarI Component - isOpen: {isOpen.toString()}</div>
    </div>
  );
};

export default NavbarI;