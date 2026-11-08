import Navbar from './Navbar';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <div className="layout-container">
        {children}
      </div>
    </div>
  );
}
