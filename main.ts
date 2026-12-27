for await(const d of process.stdin)process.stdout.write((''+d).split`
`.map(l=>[...l].reverse().join``).join`
`)
