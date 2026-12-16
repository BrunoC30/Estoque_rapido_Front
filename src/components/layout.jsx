import { Link,Outlet } from 'react-router-dom';
const Layout = () => {
    return ( 
    <div className='min-h-screen flex flex-col bg-screen-bg text-ink-primary'>
        <header>
            <p>Estoque rapido</p>
        </header>
        <main className='flex-1'>
         <Outlet></Outlet>
        </main>
        <footer className='flex justify-center pt-3 pb-3'>
            <div className='flex gap-6 items-center'>
            <Link to='/dashboard' className='bg-secondary-button rounded-full w-13 h-13'>a</Link>
            <Link to='/' className='bg-status-ok rounded-full w-15 h-15'>B</Link>
            <Link to='/consulta' className='bg-secondary-button rounded-full w-13 h-13'>c</Link>
            </div>
        </footer>
    </div> 
    );
}
 
export default Layout;