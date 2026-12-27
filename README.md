# Mirroring Every Line, One by One

This little filter was shaped for a byte-count contest, so it does a single job and tries to do it with as few characters as it can manage. Text arrives on standard input, and the same text leaves on standard output with each individual line flipped end to end. The sequence of lines is never shuffled: the first line stays first, the second stays second, and only the characters inside a line trade places.

Because the whole input is read before anything is printed, a final line that has no trailing newline still comes through flipped, and an input that does end with a newline keeps that ending intact.

## Trying it out

Pipe any text through the program with Node and watch each row come back backwards: a greeting such as hello returns as olleh, and a second row underneath it is flipped in exactly the same way, without the two rows swapping places. Empty rows pass through untouched, since reversing nothing still leaves nothing.

Under the hood the trick is deliberately plain. A regular expression walks the input row by row, each match is spread into its separate characters, that list is turned around, and the pieces are joined back into a string before the result is written out in one go. There are no dependencies to install and no settings to adjust; if Node can read the file, the filter is ready to run.
