import { Link,Outlet } from 'react-router-dom';
import { ScanBarcode,FileTextSparkles,Search } from 'lucide-react';
const Layout = () => {
    return ( 
    <div className='min-h-170 flex flex-col bg-screen-bg text-ink-primary'>
        <header>
         
        </header>
        <main className='flex-1'>
         <Outlet></Outlet>
        </main>
        <footer className='flex justify-center pb-5'>
            <div className='flex gap-6 items-center'>
            <Link to='/dashboard' className='bg-secondary-button rounded-full w-13 h-13 flex justify-center items-center'>
                <FileTextSparkles />
            </Link>
            <Link to='/' className='bg-status-ok rounded-full w-15 h-15 flex justify-center items-center'>
                  <ScanBarcode />
            </Link>
            <Link to='/consulta' className='bg-secondary-button rounded-full w-13 h-13 flex justify-center items-center'>
                <Search />
            </Link>
            </div>
        </footer>
    </div> 
    );
}
 
export default Layout;