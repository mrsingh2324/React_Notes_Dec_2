import React, { Component } from 'react';
import PropTypes from 'prop-types';

/**
 * UserCard component demonstrating:
 * - Class component
 * - Props and PropTypes
 * - Default props
 * - Inline styles
 */
class UserCard extends Component {
  // Inline styles as class property
  cardStyle = {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    margin: '24px auto',
    maxWidth: '360px',
    boxShadow: '0 20px 40px rgba(29, 78, 216, 0.12)',
    textAlign: 'center',
    border: '1px solid rgba(148, 163, 184, 0.18)',
  };

  render() {
    // Destructuring props
    const { name, email, role, avatar } = this.props;

    // Inline styles demonstrating dynamic styling based on props
    const rolePillStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '6px 12px',
      borderRadius: '999px',
      fontSize: '0.85rem',
      textTransform: 'capitalize',
      backgroundColor:
        role === 'admin'
          ? 'rgba(220, 38, 38, 0.12)'
          : role === 'user'
          ? 'rgba(37, 99, 235, 0.12)'
          : 'rgba(15, 118, 110, 0.12)',
      color:
        role === 'admin'
          ? '#b91c1c'
          : role === 'user'
          ? '#1d4ed8'
          : '#0f766e',
      fontWeight: 600,
    };

    const infoLabelStyle = {
      color: '#64748b',
      fontSize: '0.85rem',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
    };

    const infoValueStyle = {
      margin: '4px 0 0',
      fontSize: '1rem',
      fontWeight: 600,
      color: '#1f2937',
    };

    return (
      <div style={this.cardStyle}>
        <div
          style={{
            width: '96px',
            height: '96px',
            margin: '0 auto 16px',
            borderRadius: '50%',
            padding: '4px',
            background:
              'linear-gradient(135deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3))',
          }}
        >
          <img
            src={avatar}
            alt={name}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
        </div>
        <h2 style={{ marginBottom: '0.25rem', color: '#111827' }}>{name}</h2>
        <div style={rolePillStyle}>● {role}</div>

        <div style={{ marginTop: '20px' }}>
          <div style={infoLabelStyle}>Email</div>
          <div style={infoValueStyle}>{email}</div>
        </div>

        {this.props.children}
      </div>
    );
  }
}

// PropTypes validation
UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  role: PropTypes.oneOf(['admin', 'user', 'guest']),
  avatar: PropTypes.string,
  children: PropTypes.node,
};

// Default props
UserCard.defaultProps = {
  role: 'user',
  avatar: 'https://via.placeholder.com/100',
  children: null,
};

export default UserCard;
