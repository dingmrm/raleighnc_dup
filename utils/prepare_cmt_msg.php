<?php

$hooksDir = '.git/hooks';
$hookFile = $hooksDir . '/prepare-commit-msg';

if (!is_dir($hooksDir)) {
    echo "Error: .git/hooks directory does not exist.\n";
    exit(1);
}

$scriptContent = <<<'EOD'
#!/bin/bash

# This way you can customize which branches should be skipped when
# prepending commit message.
if [ -z "$BRANCHES_TO_SKIP" ]; then
  BRANCHES_TO_SKIP=(main dev stage master develop test)
fi

BRANCH_NAME=$(git symbolic-ref --short HEAD)
BRANCH_NAME="${BRANCH_NAME##*/}"

# Remove 'feature/' from the beginning of BRANCH_NAME, if present
BRANCH_NAME="${BRANCH_NAME#feature/}"

# Remove 'hotfix/' from the beginning of BRANCH_NAME, if present
BRANCH_NAME="${BRANCH_NAME#hotfix/}"

# Convert to uppercase
BRANCH_NAME=$(echo "$BRANCH_NAME" | tr 'a-z' 'A-Z')

BRANCH_EXCLUDED=$(printf "%s\n" "${BRANCHES_TO_SKIP[@]}" | grep -c "^$BRANCH_NAME$")
BRANCH_IN_COMMIT=$(grep -c "$BRANCH_NAME" "$1")

if [ -n "$BRANCH_NAME" ] && ! [[ $BRANCH_EXCLUDED -eq 1 ]] && ! [[ $BRANCH_IN_COMMIT -ge 1 ]]; then
  sed -i.bak -e "1s/^/$BRANCH_NAME: /" "$1"
fi
EOD;

file_put_contents($hookFile, $scriptContent);
chmod($hookFile, 0755);

echo "prepare-commit-msg hook has been created and made executable.\n";