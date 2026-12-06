type: fix

`LogDbConnection` now removes every connection-string key whose name contains `password`, `pwd`, `secret`, `token`, `private_key`, `privatekey`, `accesskey`, `accountkey`, `passcode` or `passphrase` (for example `HexPassword`, `SSL Password`, `private_key_pwd`, `AccountKey`), not just `Password` and `Pwd`.
