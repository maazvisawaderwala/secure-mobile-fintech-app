Feature: Secure Authentication and Threat Detection Compliance
  As a FinTech application user
  I want to authenticate securely using OAuth credentials
  So that my balance and financial logs remain protected

  Scenario: Successful Login with Valid Credentials
    Given the user is on the login page of the mobile app
    When the user enters "user@esg.com" into the email field
    And the user enters "SecurePass123!" into the password field
    And the user clicks the "Authenticate Securely" button
    Then the user should see their "Encrypted Balance" on the dashboard
    And the action "Successful OAuth login" should be logged in security audit history

  Scenario: Failed Login Flagging for Spam Prevention
    Given the user is on the login page of the mobile app
    When the user enters "attacker@bad-domain.com" into the email field
    And the user enters "wrongPassword123!" into the password field
    And the user clicks the "Authenticate Securely" button
    Then the user should see an error message saying "Authentication Failed"
    And the system should register "Failed login attempt - IP flagged for spam detection" in the local log
