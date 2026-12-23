Feature: Durations
  A duration is written with the units d, h, m and s, such as "1h30m".

  @DUR-001
  Scenario: Parse hours and minutes
    When "1h30m" is parsed
    Then the result is 5400 seconds

  @DUR-002
  Scenario: Parse seconds on their own
    When "45s" is parsed
    Then the result is 45 seconds

  @DUR-003
  Scenario: Units must come in the order d, h, m, s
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

  @DUR-008
  Scenario: A day is 24 hours
    When "2d" is parsed
    Then the result is 172800 seconds

  @DUR-009
  Scenario: Parse days and hours
    When "1d2h" is parsed
    Then the result is 93600 seconds

  @DUR-010
  Scenario: Days must come before hours
    When "2h1d" is parsed
    Then it is rejected as not a duration

  @DUR-011
  Scenario: Format days and hours
    When 93600 seconds are formatted
    Then the result is "1d2h"

  @DUR-012
  Scenario: Format a whole day
    When 86400 seconds are formatted
    Then the result is "1d"

  @DUR-013
  Scenario: Parse upper-case units
    When "1H30M" is parsed
    Then the result is 5400 seconds

  @DUR-014
  Scenario: Parse mixed-case units
    When "1h30M" is parsed
    Then the result is 5400 seconds

  @DUR-015
  Scenario: Every unit is accepted in upper case
    When "1D2H3M4S" is parsed
    Then the result is 93784 seconds
