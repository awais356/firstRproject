import React, { useState, useEffect } from 'react';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { getReferrals } from '../services/api';
import './Clients.css';

const Referrals = () => {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadReferrals();
  }, [page, statusFilter, typeFilter]);

  const loadReferrals = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 20,
        ...(statusFilter && { status: statusFilter }),
        ...(typeFilter && { referralType: typeFilter }),
      };
      const response = await getReferrals(params);
      setReferrals(response.data.referrals);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Error loading referrals:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="clients-page">
      <div className="page-header">
        <h2>Referral Management</h2>
        <button className="btn-primary">
          <FiPlus /> New Referral
        </button>
      </div>

      <div className="filters">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search referrals..."
            disabled
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Completed">Completed</option>
          <option value="Declined">Declined</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
          className="filter-select"
        >
          <option value="">All Types</option>
          <option value="Medical">Medical</option>
          <option value="Housing">Housing</option>
          <option value="Employment">Employment</option>
          <option value="Legal">Legal</option>
          <option value="Education">Education</option>
          <option value="Mental Health">Mental Health</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading referrals...</div>
      ) : (
        <>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Type</th>
                  <th>Referred To</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {referrals.length > 0 ? (
                  referrals.map((referral) => (
                    <tr key={referral._id}>
                      <td>
                        <strong>
                          {referral.client?.firstName} {referral.client?.lastName}
                        </strong>
                      </td>
                      <td>{referral.referralType}</td>
                      <td>{referral.referredTo?.organizationName}</td>
                      <td>{new Date(referral.referralDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge status-${referral.status.toLowerCase()}`}>
                          {referral.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-icon" title="View">
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      No referrals found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary"
              >
                Previous
              </button>
              <span>Page {page} of {totalPages}</span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Referrals;

