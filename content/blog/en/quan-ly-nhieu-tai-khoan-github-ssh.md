---
title: "GitHub SSH: Separate Personal and Work Accounts with Host Aliases"
excerpt: "Organize SSH keys, host aliases, and repository identities when working with multiple GitHub accounts."
date: "2024-07-12"
updated: "2026-12-07"
category: "Git & SSH"
---

Changing a commit email does not switch the GitHub account used to push. Commit identity, SSH authentication, and the remote repository are separate configuration layers.

This walkthrough selects separate keys through Host Aliases. Replace the example filenames, owner, repository, and email with your own values.

## 1. Distinguish identity from authentication

user.name and user.email become commit metadata. An SSH key identifies the connecting GitHub account. The remote URL selects the destination and SSH alias. Editing one does not automatically change the others.

A personal-email commit can still be pushed with a work account if that account has permission. Successful SSH authentication likewise does not grant access to every repository.

## 2. Prepare keys without overwriting existing ones

Inspect existing public keys first. If a new one is needed, `ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_personal -C 'personal-github'` creates a separately named key. Do not overwrite a file without identifying it.

Add only the .pub file contents to the intended account's SSH settings. Keep the private file out of repositories and messages. Follow employer policy for work identities.

## 3. Merge aliases into the existing SSH config

```sshconfig
Host gh-personal
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_personal
  IdentitiesOnly yes

Host gh-work
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_work
  IdentitiesOnly yes
```

Host is the local alias; HostName is the actual server. User remains git, not the GitHub username. IdentityFile selects the key and IdentitiesOnly restricts identity selection. Put specific configuration before broad defaults as explained in [ssh_config](https://man.openbsd.org/ssh_config).

## 4. Confirm the account and repository

```bash
ssh -T git@gh-personal
ssh -T git@gh-work

git remote -v
git remote set-url origin git@gh-personal:phuocdon25/example-repo.git
git config --local user.name "Your Name"
git config --local user.email "YOUR_VERIFIED_EMAIL"
git config --show-origin --get user.email
git ls-remote origin HEAD
```

Run repository commands in the intended checkout. Local Git configuration avoids changing other projects. ls-remote reads refs without publishing commits.

The greeting from each ssh -T should identify the expected username. GitHub does not provide shell access, and its [connection test guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection) explains that successful authentication can still exit with code 1.

## 5. Diagnose the right layer

Publickey errors suggest a key path, registration, or alias issue. Repository not found suggests an incorrect owner/path or insufficient account permissions. An HTTPS remote does not use these SSH aliases at all; its credential helper may still select another account.

Use show-origin to identify where Git email configuration comes from. Inspect verbose SSH locally without publishing unnecessary environment details.

## 6. Know what remains unchanged

Configuration affects future commits; it does not rewrite existing authors. Correcting old history is a separate operation with collaboration consequences. Never force-push merely to test authentication.

## References

- [GitHub — Generating an SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent)
- [OpenSSH — ssh_config](https://man.openbsd.org/ssh_config)
- [GitHub — Testing an SSH connection](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection)
