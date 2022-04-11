#!/bin/sh
#
# Cloud Hook: post-files-copy
#
# The post-files-copy hook is run whenever you use the Workflow page to
# copy the files directory from one environment to another.
#
# Usage: post-files-copy site target-env source-env

set -ev

site="$1"
target_env="$2"
source_env="$3"

repo_root="/var/www/html/$site.$target_env"
export PATH=$repo_root/vendor/bin:$PATH
cd $repo_root

drush9 @$site.$target_env cr

set +v
