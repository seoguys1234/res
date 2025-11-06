import React from 'react';
import { Link } from 'gatsby';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

const Breadcrumb = ({ location }) => {
  const pathParts = location.pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          <Link to="/">Home</Link>
        </li>
        {pathParts.map((part, index) => {
          const path = `/${pathParts.slice(0, index + 1).join('/')}/`;
          return (
            <li
              key={path}
              className={`breadcrumb-item${index === pathParts.length - 1 ? ' active' : ''}`}
              aria-current={index === pathParts.length - 1 ? 'page' : undefined}
            >
              {index === pathParts.length - 1 ? (
                part.replace(/-/g, ' ')
              ) : (
                <Link to={path}>{part.replace(/-/g, ' ')}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
