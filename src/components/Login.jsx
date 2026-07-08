import { useState } from "react";
import "./Login.css";

export default function Login() {
    return (
    <div className="portal">
      <aside className="portal-panel">
        <div className="portal-panel-content">
          <div className="portal-mark">
            <span className="portal-mark-glyph" aria-hidden="true">
              &#9670;
            </span>
            <span className="portal-mark-text">Ledger&nbsp;Access</span>
          </div>

          <h1 className="portal-headline">
            Every record,
            <br />
            one line of trust.
          </h1>
          <p className="portal-subhead">
            Sign in to review filings, track submissions, and keep every
            entry accounted for.
          </p>

          <svg className="portal-ledger"  viewBox="0 0 360 180"  role="presentation" aria-hidden="true"  >
            <line x1="0" y1="30" x2="360" y2="30" className="ledger-rule" />
            <line x1="0" y1="70" x2="360" y2="70" className="ledger-rule" />
            <line x1="0" y1="110" x2="360" y2="110" className="ledger-rule" />
            <line x1="0" y1="150" x2="360" y2="150" className="ledger-rule" />
            <polyline
              points="0,140 45,120 90,128 135,90 180,100 225,60 270,72 315,34 360,44"
              className="ledger-trend"
            />
            <circle cx="315" cy="34" r="4" className="ledger-point" />
          </svg>
        </div>
      </aside>

      <main className="portal-form-area">
        <form className="portal-form" noValidate aria-label="Sign in" >
          <div className="portal-form-header">
            <h2>Sign in</h2>
            <p>Enter your credentials to access the portal.</p>
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email"
              type="email" autoComplete="email" placeholder="you@company.com"/>
            </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="password">Password</label>
              <a href="#forgot" className="field-link">
                Forgot password?
              </a>
            </div>
            <div className="password-wrap">
              <input
                id="password"
                name="password" placeholder="Enter your password"/>
              <button
                type="button"className="password-toggle">
              </button>
            </div>
          </div>

          <div className="field-row">
            <label className="checkbox">
              <input type="checkbox" />
              <span>Keep me signed in</span>
            </label>
          </div>

          <button type="submit" className="submit-btn">
          </button>

          <p className="portal-form-footer">
            Need access? <a href="#request">Request an account</a>
          </p>
        </form>
      </main>
    </div>
  );
}
