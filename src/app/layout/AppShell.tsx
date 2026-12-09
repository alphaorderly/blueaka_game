import { Outlet } from 'react-router';
import { AppHeader } from './components/AppHeader';

const AppShell = () => {
    return (
        <div className="flex min-h-svh flex-col">
            <AppHeader />
            <main className="mx-auto w-full max-w-[1180px] flex-1 px-4 pt-5 pb-12 sm:px-6 sm:pt-8">
                <Outlet />
            </main>
            <footer className="text-faint mx-auto w-full max-w-[1180px] px-4 pb-6 text-center text-[11px] sm:px-6">
                게임 이미지 및 에셋의 저작권은 NEXON Games Co., Ltd. 및 각
                권리자에게 있으며, 비상업적 팬 유틸리티 목적으로 사용되었습니다.
            </footer>
        </div>
    );
};

export default AppShell;
