# Sell Ice to a Penguin in One Line

Entry for the make.fun competition
`u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624`.

`main.ts` writes one pitch line (at most 199 characters) to
`/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR/entry.txt` when that
variable is set, for local testing).

The pitch (149 characters, UTF-8, no trailing newline):

> Your iceberg is a starter home — this one is glacier-aged, hand-carved, small-batch, and comes with a view the whole colony will waddle over to envy.

`main.ts` validates the line against the gate (1–199 characters, not
only whitespace) before writing it, and fails loudly instead of
producing an entry the gate would refuse.

Run it:

```sh
node main.ts
```
