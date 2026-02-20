const Logo = 'https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/logo-nav.png';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-4">
            <a href="/">
              <img src={Logo} alt="Logo" width="180" height="48" className="h-12 w-auto" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

