Feature: Durations
  A duration is written with the units h, m and s, such as "1h30m".

  @DUR-001
  Scenario: Parse hours and minutes
    When "1h30m" is parsed
    Then the result is 5400 seconds

  @DUR-002
  Scenario: Parse seconds on their own
    When "45s" is parsed
    Then the result is 45 seconds

  @DUR-003
  Scenario: Units must come in the order h, m, s
    When "30m1h" is parsed
    Then it is rejected as not a duration

  @DUR-004
  Scenario: A bare number is rejected
    When "90" is parsed
    Then it is rejected as not a duration

  @DUR-005
  Scenario: Format a number of seconds
    When 5400 seconds are formatted
    Then the result is "1h30m"

  @DUR-006
  Scenario: Units that are zero are left out
    When 3605 seconds are formatted
    Then the result is "1h5s"

  @DUR-007
  Scenario: Zero is formatted as zero seconds
    When 0 seconds are formatted
    Then the result is "0s"
