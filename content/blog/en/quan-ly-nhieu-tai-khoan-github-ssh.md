---
title: "GitHub SSH: Separate Personal and Work Accounts with Host Aliases"
excerpt: "Organize SSH keys, host aliases, and repository identities when working with multiple GitHub accounts."
date: "2024-07-12"
updated: "2026-12-07"
category: "Git & SSH"
---

> A technical overview compiled from the references linked in this article.

An SSH key selects the account used for authentication. Git’s `user.name` and `user.email` identify commit authorship. Changing a commit email does not switch the authenticated account.

## Prepare separate keys

Check existing keys before creating new ones. Choose distinct filenames and add each public key to its intended GitHub account; keep private keys private. Follow [GitHub’s key-generation guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent).

## Configure host aliases

In `~/.ssh/config`:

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

Both aliases target GitHub while selecting different keys. See the [OpenSSH configuration manual](https://man.openbsd.org/ssh_config).

```bash
git remote set-url origin git@gh-personal:phuocdon25/example-repo.git
```

Replace the example repository path. Review the repository’s author email and remote before pushing. Test each alias with `ssh -T git@gh-personal` or its work equivalent, then check the account named in GitHub’s response using the [connection-testing guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection).

## References

- [GitHub — Generating an SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent)
- [OpenSSH — ssh_config](https://man.openbsd.org/ssh_config)
- [GitHub — Testing an SSH connection](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/testing-your-ssh-connection)
