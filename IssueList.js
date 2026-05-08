import React from "react";

const issues = [
  { id: 1, title: "Bug in Login", description: "Error 404 on login", status: "Open" },
  { id: 2, title: "UI Issue on Dashboard", description: "Misaligned elements", status: "Closed" },
  { id: 3, title: "API Timeout", description: "Delayed response from server", status: "Open" }
];

function IssueList() {
  return (
    <div>
      <h1>Issue Tracker</h1>

      {issues.map((issue) => (
        <div key={issue.id}>
          <h3>{issue.title}</h3>
          <p>{issue.description}</p>
          <p>Status: {issue.status}</p>
        </div>
      ))}
    </div>
  );
}

export default IssueList;