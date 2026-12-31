---
layout: ../layouts/Note.astro
title: Round Robin Scheduling
---

Round robin gives every process a **fixed time slice**, called the *quantum*. When it runs out, the process goes to the back of the queue and the next one gets the CPU. See also [virtual memory](#).

## How it works

1. Take the first process from the ready queue.
2. Run it for at most one quantum.
3. If it isn't finished, put it at the back of the queue.

### Choosing a quantum

- **Too short:** the CPU spends its time on context switches.
- **Too long:** it behaves like first come, first served.
  - Short jobs get stuck behind long ones.

> A good quantum is much longer than a context switch, but short enough to feel responsive.

## Example

Three processes arrive together, in order, with a quantum of `2`:

| Process | Burst time | Finishes at |
| ------- | ---------- | ----------- |
| P1      | 5          | 12          |
| P2      | 3          | 9           |
| P3      | 4          | 11          |

## Implementation

The queue is a `std::deque`, and each process tracks its remaining time:

```cpp
void round_robin(std::deque<Process> ready, int quantum) {
    while (!ready.empty()) {
        Process p = ready.front();
        ready.pop_front();

        int slice = std::min(quantum, p.remaining);
        run(p, slice);
        p.remaining -= slice;

        // Not finished: back of the queue
        if (p.remaining > 0) ready.push_back(p);
    }
}
```

---

## Further reading

- [Merkle trees](#)
- [Deadlocks](#)
