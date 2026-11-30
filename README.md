# Teleoperator-Aware Adaptive NMPC for Shared Autonomy

Source of the project page for

> **Teleoperator-Aware and CBF-Based Adaptive Nonlinear MPC for Shared Autonomy in Obstacle Avoidance of Legged Robots**
> Ruturaj S. Sambhus, Muneeb Ahmad, Basit Muhammad Imran, Sujith Vijayan, Dylan P. Losey, Kaveh Akbari Hamed
> arXiv:2509.22815

[Project page](https://ruturajsambhusvt.github.io/Teleop_ANMPC/) ·
[arXiv](https://arxiv.org/abs/2509.22815)

An adaptive nonlinear MPC shares control of a Unitree Go2 with a human operator. It predicts the operator's joystick command from a noisily rational model whose parameters it adapts online, avoids obstacles with control barrier functions, and blends its command with the operator's. In a study with ten participants, shared autonomy cut operator effort by 51% across 50 collision-free trials.

This repository holds the website, in `docs/`, served by GitHub Pages.

## Citation

```bibtex
@misc{sambhus2025teleoperator,
  author        = {Sambhus, Ruturaj and Ahmad, Muneeb and Imran, Basit Muhammad and
                   Vijayan, Sujith and Losey, Dylan P. and Akbari Hamed, Kaveh},
  title         = {Teleoperator-Aware and {CBF}-Based Adaptive Nonlinear {MPC} for
                   Shared Autonomy in Obstacle Avoidance of Legged Robots},
  year          = {2025},
  eprint        = {2509.22815},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO}
}
```

## Acknowledgment

The work of R. Sambhus, M. Ahmad, S. Vijayan and K. Akbari Hamed is partially supported by the National Science Foundation under Grant 2423725. The human-subject experiments were approved by the Virginia Tech Institutional Review Board under Protocol No. 24-1013.
