export const Header = ({ onLogout }) => {
    return (
        <header className="bg-white shadow-sm">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-blue-600">TaxEase</span>
                    </div>
                    <div>
                        <button onClick={onLogout} className="text-sm font-medium text-gray-600 hover:text-gray-900">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
};