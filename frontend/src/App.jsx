import { useState, useEffect, useRef } from "react";

const API = "/api";
const LOGO_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAB4CAIAAAC2BqGFAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAA0rElEQVR42u29d5hdV5EvWlVrp5NP59ytnJMlWcGynHPOxmbMjDFgwvCGYZgAvLnD/RguMJdJzGOYeweGazDYBBszBhxl2ZJly5ZlWbmlbnXO4eS0w1p1/zitlqzY3WoJM987+r5W9zn7rL1WVa1aFX5VGy+lKBz3QsTiL8wM/1VeF2xRxRud8i7ayW/9VyLxmVfEzOM8mMYbnZLc9AGn8rkT4gwrmtrgZ/4WIjLzyTel6VrPeWLY+DhTnuEFXtrpPqVz+fIZrr/wnJvIJH+H+5XOh1CcdXP9rpTMebr1tBH6g6lVTjfyB/MwJ/hAvs7lmPodiu2ZCP3B4f/xBDp5VhdmntN7l+NHow8O/z8ILC8aZ+djCfT7QpcLJhDncqMTvns82+gDtfLzzbxTjn9ebzpOJTqvpDmljzQ15o2NgwA4dSadcvzztFdOmI92XjfaBNdwZgcHCQGAAJVUrECBMnQdEJiBmVnxBdYtU6OMNgVGTfuSTjEgAhEhgHRlQTkKAIAt09R0Yfmt3qFBBEBAHYQFhqZrDKCUgg9wNEybLHHPkcpnP9YRBJF0ZVJmPFAhM1w3u6oyasZsu35BXShokeMIsaCstLy3Y7C7PdbZPDCajhFwGIJCF1Kq8yE65y5eeEI8+oQRz/0GEx+BATRBnuslIBfxhdZev2j15XPLK32edF96fk9FuX/FRfMtA598Yms6Zc+dW1dSHqhrqIqUhdMJ753XWrY9+04im4xOntwTnOE5kuJEQl8YXXFKSReIo14mFAre9bH1F18xt6ejf8uL+/e83TE0nBkCmNsY/e7f35bzxM53h771P3+jA3gAAqAi7FuxdvZl162aMbd+x+aDT/+vTYVCLqqHvMmL9vld4FkJfSHcUyLpeTEo3HbfqrseWvnuOx1P/Mf2lu5RHSAAPiHAKrW+/LVrfvJ/tm9+o/tPPrUxl9Of+uFrJbrfluxImYG8CzCjquSBT1x50aqFP/7uy6+9sKNMhBHGQsMfhHPy/BJ6IosUgvJuQYT0L37jetMU3/wfLx5oGy0Fy68ZyIyIo17mM392zaE9Xd97qfkT1y6snV965VXLvvKpZ2KDcY0MBcwIQJhznREoLJtb9aW/fbDt8Mi3//pnAdANTVfq7BHg4slxOp05Layi860QzkrltFsomx39zg/uaN7b9dGPPTHQlp2hR4JkoGIB6Emvsbo0XBn8xUvNH1o/Z+11cw81j776wv7axjADGoIMIE0heewXeoMe7miJPXz/PxYK8W89/scqSI7n0NkM0FOGoo7/85SrmGykUDSiNTV5PMOnEzrHATTClGfXzYt87W83fue723/0i731ImyhUAoQgJBsJQvgrF7TUFDejl09f/Dg8scf27Xj3c79O7syfTmfZhY8WzIYJAABGIDZIl1H/dkt+0sD4tEv3vPyczvZkQLF9G7Q8V8mLulTjN6dxcWYwO0FYc5zKxpDX/6LFd/4+msvb+6cqUdRASsoLsUB5+q7F4bCYcmFbDyHAIkslwfCNWRUGVFTM2NeZtbS+o/+1eUFZUvl6UAak2DUARv18P/+0eu/fnLTV/71o3n0GNVZfdeJO5Ynr30i3xVN5DsD1Sb7/oR1Ckhm9tOX/3zRj3584PWdo3VaQEogREGEyL6QL16wpcpcdeNstlA4Yl/zoO55t963etOmQ34JSZVbdem8j3xm7Q++u1k52DCrOhXPCBKsmACBVYlmvba3rakueP1dl7z44tshza9YIZyohU+nOiZFk4nse9GI1hl00JQt+TMpFgBCiCv3k4/M3Htg+FevDNZpfk9yMWLLitOcX31Fw4bLZ//85UNeInv95bVDCdW+f6RvIGUF1EN/ePm2XR3rrph734eX/8Xnfp5Mqq/9693dvSP7WroDbAoiKN5aqbBuvry9+dbblwat8P79bQHNOl70ziV4MPHjcfyy0+rocVZP+bg73UdEmJLu2tUlc5v0f/tRZ6Xwq6JwATCo0sqAryL66s7W9fN9G9fMf2pza9eR2Pr1jbu2D0Y1357mvoH+wb/64tVzFld86uNPlEQi//Svt//s8TeeeuHgpz99/XBfPJXMCiGIEQGBQUOx/c3mP/3rW97a1GrnbEKamnBMdkOfLKZnOgzPxXc6rTgjKGYw4cP3Vv3giW6Z1QzC4o5GgJRyIOD90ceWjvTzM68duWRJcO36+T/d3Hb9mqqBIZWIJT0Qt9y/+q1X30OPFq6c9+D9Cx77/rZnXu34/751t0+zf/nsvurKMi/nUtHUYDCF1pdL+zTecN3S117bF9KsKejJqZlbJ5iM02nenTzRU+BIEFLKvfzS8q6eQvegGxSCGRABARWoq2+aNzKqHvvulkcenLl4XuNXf3RQZIf//CNrX3ut/YrLarKG+Nr/vNGCwpOv9r6ypeXhW6OD/ckt747+n3+5Mx8b+fR/f/GBP1x/56MXZ1VBEBZdTZBcI4JPPflOw6zorIbagmfDBfRdJi3R5wJeOWYSIQCCVAwG3H5D+S+fHcY80piCQkTIslw4B6+/fu7PNw+0HOz4k4+uGBrkx19pu/WiiL8mGg7xpz6+/vVX9n39h7vvuHL+n31y2Uc+/WxPV+qJ7927aeuhL/3Tm1/+xOXLlpf8839/wc8WKmAERFTMGlFC5kMBfdnFM9/afiioWSe4i9Me3pm0HT1Za++UUzz2PgIhZpW3ZEmwJAKvvJkICW3MBAGQzASwtWW4ImDfc8vyX24e2H+w85MPLcyOiO+91LJuhrloYf3jP3zrR5u6P33P8vuur/j8F18ZTWh/9PDitj2tfTHtsg2NFy8v/eLnfhvwLIHE4xkCBGbWQPT1jtx63+odL7Wh5OLOPrN7Mu3kPkbocxl6PPh5phQGAiJklbz+ipI9B7JDA54pxHi+hAEkKEvoO9qSVWHvtpuX/vKV3r4j/R++a1baEVRI6eBlVHjDkspr14U/9Zdbs8r87jfXt7UM/eUPDn3+gbkXLa759KO/ikBQp6JngGNUHvM/xWA2vXZdYyrh9vWOGkJndZbjZNpjlscIfe6B5jOZkwgAIBUbPr50ffil15LCIQ0ReUz0GIARmdkibfuR2Nxy7+aNc3+ypae7a+TrH5v59oHc3/+66zO3Va1bWfHQ57dGgqF//MqKTZtb//Gpjm9/fm1LW197ZyYX0wrpgkBCGJtHMTUDzESYY68sYsyYV7PrnY6AMJU6tbo4c3xjsmbJ8ddPj+qYiIcCADkl6xuMmhrrrR2pgNCYj8ozvu9CH2lbDsfnVPHlqxorI/Kpl7sWzS1bPadkz97e1rbUgqV1H7q+/MVXOr//8uBn7plXFXT+2/dbqwO4bEnF/gMjPqEfO4CLXEQAAE8xoFp32ey3Nh2xSFPvTz1O3AeZlDgef/EFRCohOMAVFTQ8ZDMg4fuXCigABZAANJgqyfrFy6PzytLVJcEXDsvW9qGLZ8rWIeu510eWVOffeLMtOZr4yq1h32jX5pdaHr6ktEIUksmEYgSlTlwqIgBaoA/0pi1d+kxLSoXToQ3OYEGfr8NwQhKNkFVyxWJfOqV6ehyLtOOnVNy3RYoTYl7xh24sfX1PIp7nP7y+NjaU/uHLsduvqSkLcn/HyEXzIp/8xIb1l85uqDCzowkmKi/xz6sxhD/Q0ZU3CPk4/gEAAwNA3rEvu6p+365hO+sRTQ8y+mTqn86Vv3ASjcwMKuSjbJbHQvI4pruPsR1AIHiKZ1abOrnP7cvub0lHOe4vq8wrvXlv39BwsrIE580uJdOnlc+uW7FixfKa+Ehuf69TKHgP3Vm9/pJgWrpwNE3LR38hQsXsFPKWSXzibace8j2rjI8r6+kh9NnBy8DMQICGTrYDCHjCF5DG5kSEBeAFc82+QRkE7cGrS/7+qXhHX+yqpf7RlB3QwWWtfzQ31NmZ7OmMD4xULVywbnW1cPLbmjM9vfmPPjR/ziwtrxS+X+8TgAJUjicI+IRjYbpzHaf0xWlahj5LbhsBi9oSQIFCBgRmBGYGZgBQiguedD0Pjr7hD1H7EG+YExiNu71JRVJ29qULHhQ8TGZlZ/vggd0dzfta0fDPW7l4/rolQilkeHvfiKcFb7s6qhtqPLHCCAygGBBYaOS6ajw+ev68wZMLFbRzj+KfPQTOY76DAvZcNixiQGJWgMU3fWGtaXbYK6iOQzEdyQV2PS8c1GeVqzcP5mdG9agfOvplNEBKgefhYIJdsJtmM6L77X942cum73/w4lQs1dUZ+8XTuxfNMGY2isOt7BdYpDYismRLIx1kPisFIJ9nwM3Jg9MpHY1JcXviFzNQNq8iYU0BAyIDE6EjZcZzr7+h5IbbqktrfY6UBojO9nzTLFPqGI97s2qwY9A2NEJAQ2Ayr0ayqjRAHV3xHz++s95Mf/GbH5m1bFU47Lt0Td01K8ve3TtSXSn4/ROTwJGogUpmMg4hTSPUZoLLp7EtfHqGTFDfT4jNAEOxQjQqGIpYJMy5XmVT6Ja761uOJFsOx0aGcwLIR7irxTZcp6nK8KRMupAtSEsnDWE4qzwJAml3m/ObrSOLqt0HPn41hGdbFbWJnB7LihVLqsMWj6ZdU4BUY4cDItgg6+oCmYzKSCkEnou4TG35hOcTRnX87JlZB+obkiWlmgbEij2lSsr1++6v2LVjoKu/0DA7WF3lt1kSogDx/OvxkcGEkqqqzDR0cj2lADUiW6Fi2NnpXTTHmNkU3d1Ow/2J2gU1K9cvXXbxwrKqEitgZfMOISjmIkoMAVxQ8+dFOjtzAKem6FnUIwMBEADyFI9RDc7n631uLoABODDoabqKluqFuJtk965rK3ftGPEsnQvO3rcGMilHALJiH4pMmh/bUrj32uolMwPtXR3zagxTY6UkMx4Z8VbO1FFoL7+diL3884HYT1atW3Tzxob2kex3frsrnrCl0lyPBRV1MSjFGsD8+eGfPtHlAzEF4UUA5DGjfGqSSVOLchAAwaQLRgzCpK2GhjNNs80Ue1FL+MLagf25WVXWzt3ZV7bG8ikpCBFQIPpISBev3tAwkoTRlJtzmAEKHh8e8sImbVxoHWyL59PxP/3jqzcutA688oYoxLdtemderV7h92IJZkBCJAAGyCs5syHgSdXWnvGTVoShTi2KMCbdk5frKZZW8FFfYHIzRtBB7NqXXbbQ9ADJx5aJiHSwObn+kkq/bhSUx4qJkACUgqqgho4rlOcyNA+7jq1a+lU8y+vnaPPm1t//oSvePmx/9XvvHhyEm2+cMZKF4TTs6LC3HYFkHASOyZ5ASIO7fkP5u28P24qLBu0ZDv9TrujkUB+fJ9VxgqXMiHBW8/mk77KCANL+dvuGK9SMxmBqNBW3oazJn+jLz58dqKv293U7h/aMJNIFv9BcUPPr/aZOgqQGUB3W1s71ayLvSQ+BPVvdeM+aOcuW7nmvY+3GRfpIc0/X6GVrZ+Xy6Ugg8Iu2Hr8AYAAEV8mqEl9tjXjmVyMR1JQ6i4o7dTqxqDMmLJVTzBlOU7QDGZkI0oqJvUs3VL65L7VgfkQ3oarSSo5kdWQn6117W6OjYLAno5CtEC6dH9F10zLgYHtmVq1/+cyA6+ZNHXwaBtiZtXzhoivWhi3q2rXDZxo18+ZsWFPz5rbWPc15PwkJrBHFpHPnrdWdHdl9h3MhTZ+gKBZjvjQe2eZiIPfoT5zA108Xjz4DNyby0dl9nOIsGTSElqH81asDfY4W9Wu6qQ+m7MoA9PQ59XMCXk46eZssrX8kF8+rhfWiojxcWW5sfS/WNerdeGn16GjO0BQDWULqhbhKDrmp2M6dXXv2dqHQgpj7+TMtg0NkEAiirOfOmhNatdB44peDETSOBk0nSmvCcRGZUnzkrNG7M0Rjp5yQZ4SxfwQ5xT2D2Tuvrt55MDuj3qgI66mRgghpHT3ZfMwuLdNDZVp7W95xPJ/wGmp118O6ELQPFhI5ONSRXtRk+f0+JCIBnp1TRjhYUbn/QE9tWMZG4z95PoaOJghYKeXXH7q3/Fe/HUwlwEcaTOYQQ0QszprPlcqnJvS5p3ZOPQIUYx3AACZia9Ku8suFi8oef7pjbqVRXuMrZB0vT3VVWt+wjcAVEb2jP9864paERFMUukcK+TyvX1wykPBkwZ5RF9J0w/LpVjC47ZX9B3d05HJMKn+gLf7uXjAJESAN8OH7yw/si+/ab0dI56OW0sRXoY5qjHOJUE9dR59LdrGoPRjBQtzVkb1kgdFYX7G/Mz2jVpNSVIa4Zyg/s9Y/MJgN+LG33/Mktvdk4zkZy7gzKqzli8szaae9OymQI0FBhKWloabG4JH2kbztVJSLPV12LI7KVlmGW28pySZyL27JRIWOgDRpk2zSLvEZKDMVQp97yWMxZAqIbzWnNyzVFy+s/s/n+usrjIhfzzjkgBxJS6EpgymR9Jhx/0BhNKUWzg2iUumsWxmB4Xi+rc9m6aGy62fWrrlybUO59+9PtQ3FJCKP5PHuW6P5VO7ZzZkoGVTMssCFqFs4Ha3PFxD9tLArBGZWzC4oD1SWpaPJj95Uiob/19tiy2aY4ajfyatNWwZIo1WLAl39XttggUExqlCJURXGlfXqkmU1juNtfbcnniVdUF21VV3pf7clt3mnU+GDykpzxQIrEXc2vV0oI1MAFKPB+Lur2WLm82XenVbqcfwjZABByBLeOJSpL1E3XVbTk9G2bB2sCsDIqAKX+kecQDmWRchAJQH703J5tWosg7mz6hYunlMakG4hly54sZT7k9dze3q8Kk2bP9tYPkfbsT/7zkGvlHTBx+FFz4PcTJwaF86OPnYkIsDYFgNkJEQN8e2uwvBAet1cY+n80u3N+UTSRVBS4UjCk7ZknVHDeZXaVYv1SDDQUF/eMLepJBqK+NAnbEtzUbfQo4tmMZB6dYcdS4gQaDqQLo4lgYvZw5PpPREinjvMY6KEnkbkTjE4g1jMXiEAE6CfqCsp3zmY1MFZuzy4ZJaRdzmb94SCtAdpj1c06tcs9QdDwcaqUKQkXN5Qbxi6qYOhCTvvzKm2Gsr1AtLwiJFKQamPTFPYQAXXEwyaOAqlweknIpwRqHV+dfSZXfPjrSWplAKWwA4oieyCHFUSQM6NYm2dUVviIyYp3Xl1Iu+QZVklFaV1ZUZNRXDOxRezne9rbU7Gc2198Xg8n0o7Ub9yWW/ry9i2s3hmMEe+gx3YftAeGk4HgEiIkyc1LQI0ET9u6oSe7BRPxBKOoYhYATCzB6pI7jTb61fVLF9WvmSGT8tl9h3obqjw1VSE24fl3q7sgiY/CL0iZNY0VmazHrqJeDLX0VM42JaMWLKyTBsYziez7sKZPkPJsKEiUZ9tlu5o07e+MqzbniBxARZ7ytoL7cJp55OofPyfAhAB8ux+4ZMrrrukkvJpP+HO/XbBxWg0HCqNXlxjhiKZN3Z1CeJkRB+JpVxPOnl3OKMyGW9WnVkThUIufzDlLl1Y1hD1chl7wdzoYH8u19911fzqRfNm/uAHbTIj6Wjh0KSMkJOhYmfHGp67HT0Nqg2PjVJ0YZAwoQofeWDhDSut7OBQuCRqBfxKcWw0W14WamqsMMPheXNqGmrCIQO6RqQnPZ+mH+m3IxFjw0UlM8sQbedwR6q8Jrp+YSARL8xq9AdDPiDlAabieRO8uEu9vbYlBE/EGznbqk8XjTgdpPZCWx3Hu+MIoBAUMxKkpLNiWdmHbqxwEqm6WQ3KdQDA0CiVla6jZs1rsEIlYPgb6suWLqw6crj/QGeytCqyYWXZkibdRBvdQipdOJIw77iqKjGUmjvLF4yErKAlEDTAwYyRiceXLAy/s9dhl2kcFnWh7FpmFg1gno9mgBOCqQEUc3ouKKnJTz2ySCT6G2dWxWLp2FAcGCIRP5OWLriaEZ69Yqnfb+zZ3fb403vYxGs2Ni5u1IOGY5ia3wehoNi2t3D73Uu8VLKuMRqJBk2fhbomHTmUMdOJVGVUzWuMZKS5ry0d0I7DV14QZw0RtfNRlzvhdgbMwECQlM761RX1/gwIXRiipbmnkC80zpChSGjWjIq8h6nEwCu/fvVIv51IpddeMWdGqfRSMQYlXFf3+0HiL5/t3nDjukp/NhE2yiqCdsFBYaFUtjJb2obWLgkF/aWDg4lr1ldve0O4NmsXBNRxvB5/n0SfkGg4r+XqYwAiAAXsgPfQ7VWWE6+fWZPJOC9taRtJOCUhEY0E6xrKNSPw9HPNQwVj9VVrN66rqwgp09QMkbN8Fml+8LJvbe/xNy5Yu6R0cCBeW+v3QGfQnGw6k8zs71J2YmTtuqaKuuqW5u6q8iBr1p7DqTFNfZoIyNQWfjrtPJ5lPW2ubFIGzcQ/GstTMDMwImSUN6shOLOKfH5T0yA9Oto5yu1xMHQR9NMLW7r+41fNG2+/5sE/vLIhMGr5MFBaiqZmVjVJKYOW2r61syUevOWWi3qHsrOXNBjhUkNHMnzK9dIQ2rOrd8n8kOcqyVxVGUyOJm66viHoA1fytJ/zpysrKRKBJtJa5qwdqiZbbchYxPcDA7jgbVgTcTPp6oZ6wwrsPdDbmWAGRci/3NS7/eDQHbfNn9dk+iwnGJC6ULmca2cSTjpt+qz2zqEDfdrDj17V2zVUP7deGCZpmmb4hZfWI+X79o3a2axCYfp0zfA1zWnMJlMlIbjsyuo024Tntz/Y8XoDEWnKzbUmzv8TbzHedArBUbIkZFw0x2foerSuZqCzb2jULbhQHabn30509cfu3FhuOMlI0NZVmvy1yvNUqt+v+1HanuM9/Wz3DQ9erSlJuvIZ0vUItDAFopph9Ay5maG+xlrD0iBve2ZZbTyWQt1sa+659+5Flq7OLNRTELgzk4XOnWmT5tOYdlaEkGT30kvKokahur7KZ0BP99BwUgmBXTHoGlVBIVO9PaZKpeMxTykwfIVczs6lMqmUDvKZn+6cv2b1qsUlsXiuYd5sDFTpoTJHyXwmk1ahnsNdFVHN9VhJp37egrb9HYnR9Mo18wY6u2tKzKuvbEyxTTQ52MC5nFh0Lop44t3WTvEnQkHJirAe1fNMWlm52X+obTSRjxdQ2uAqszxI+bzsHSgM9406yZQQWrrnEDsJcG0D8tve6O7OR+99YOWRPS1l1UEWQph+Mn2GSYYVOLCzY3RwtGPQdVxlBQJGMLx75yGpOFgSiYat3tb2W29uCujKk8eQ6ucivBNNZU3wkJ0Ga+9oLlkxA0FCeUvmm7NLMOYF9EBk8MiRls5Uxyj0pbAmDACeIGCpUDlBA4RyuTAS64qzGWjrSD3z2/ZHHl4db96ryPRDKtnZ4mWHkUzd0Pe913NoTzNJN5YFqdTFF89kLfj9x97cuK6hor7STmc62oaWLKpo7Uq19tom0VjOeLpDeie8NLiQrfn4KOgAwVWsk1q5wJrdFDzSnjp80LSzZjJDHiskMEm5HmcLXLC9ZAKaDw6V9MdC0TBHakOOeuWllhWrG/r37mztdtZdlOkflr6Qjm5BObJrMNPRmkWnkLIpk/dmVIsZcxrf2D2YzbAv5NOilcL0Kbt/oL3vhisr39rVrjymoyHrc0nBnLVTkDZlm3EKHOIxkD8jcorlJcusWRUiaOCiuaH+4fiBllg6QzkbMq6SQMDoSkjllTss9Xi2JoqGzy6psGPoyXD5vIrc1i3Di+aW9rQPDqdxZlO4rAQH9u3vcyJ9HUPxEc9WFM/yytKA4fM99+o7FWEwfYHYwGBPe29VTWTfvu6V6xeuXhV+e3sqBPq5q4mzluJqU0PDTIU3CMygAADBYRUM8LplATtvJ3VD2k5VKRmk8o5ixVmbLQ0AaCQtUYgKwQDcPKRVBFyLR7d14JXrynbu6LbRR16hY0gy0uBAur8nPZwTZIp8Mu4wpR1WzPPnV7UcGdm9p+/21Rah13OwZcWlyyIBkc3vHu7pu+uGqj17c25OiWJSEaYnA3DKd2i6TryJzGLsJ0IGVF2FkIpEaVUwbKXSdvOhVMewm5IwmAdXwcEhLgtqZX5CwJG07EqgTwCqwrPv2YsXlFKsfyCO5SFMORBLuaamTANbe+3RguYlhj1G24VcXi2eZS2YU/38q63scV2l30mOIshM2t78wr5s1jvcFi81nGuuqUyzV1win7NVdzqJPEVV1nlpVgygiqoZgAk85AznH7p/cWNN2cGW7OEulc5De5/tARZcjCU5AmIopVJ5ZeloCM9VWnkQLd3uHFXVjWXVIn6o2y14Wm0pKKmyNqRtGBry2PAHwc7k3KyDSoFhiBuvmj2acF59s29WregfsfuH7EJebX11vyIsKSvxFO3f3bV+Ps9o8jtKEYECNSmM+qmtqdOMcF7qDIvVVqxAKZaKWTFLpRR7SuWl7PDSH7t70SXLqhfPLb99Y01/V+/BzpzLqAEcGVQ+RX7CnA1dox4JlfVoZhkGhds7rFIisrrOPdKeybpaJAhBPyRSsjSkRQP6gQEueGyns7qm6RoOJ9QVa6qbZlbtP5JqG3AiAWFpvGfvYDbrXH35zPLq0rSyBuKybVi+t3tg2XxOsZfxXFTIipViVawV4LOAzs9cynkKq2Pag82CGAmBWAhEgUAIABJBEvss/vz9a++7Ye5g94CSMhlLzK6mQi7XFsfOYSSb/CQUsMaKNBAC51QK6biSQfgD1y4yndiIYWpugW5e6R+K2XXlmmWIvW1OuDxap6eyWXAUex7Mn23edNNSn+5tfrt/RilGLE7kvJXzQmZAbNk20D9aWLys4Q8+sgZdZ2goVbAL8xfUvPJaqq89wwyq6DEyKMWskOU0UWUDRk4O2p3LiCRQN9mwUPeR5dM0g4AQNGZCReizqKE81DeUQCHcgpNK55JpR0npeDQwBAHUCFACZ9gLR7mxFHOudCQ7LpaX+UKak8hKYpCo15RTLu9JhkJBxXNUXaK7dkEpcCTnCjB/hj9cUQaOu+ntAZ8FtWG0PaystAYGCkh40fJy07D6u2ND/SlbckAX0XJ/uKq0f9AWEsFjVug5yrG5kPHScTkNEMeTCT2Jb9JYU68iuFUda5gNwCCBQQEDS2AFIEEVf2bBc8DTQDjAAEBABEiABmAAhQAEAA/YRekA55WUY51rUAHLo4aBALRBCUAJoAHqgDYoDZCAEYgAXGAPXAFkguYBKwANKA/SBNQA8yAVKAs0EzQNEAEksAIZBF0AFrOXRaAeARCNYfbG3kQ4cw/O06qOKTw1qIh9yXmuBDSBbCUR2A+ERAhgS2WDBIBiux0G5QOyNE0yMHMA9YJ0s+CGQTOFzgDAR8thxngEAoEU5zgnAAOgK+AcuH7AEJqIVDxUEYEZBEBKOQ7IBmEVUfkApBgAlacgA8oPYJFRBOsT6ACcVa4FFBaWBCAFOfYUAAHqIDxQLoAf0BLa0QzMsUIKAshLT4Hyk6YmnwnTJgL+OMnPgZxUi1eULlloaToFTf29g/ld74xoDuRBrr6yenatqQuNBWqEmZx6fXusv33UFAIBC8q77Ka5Fy2vbG5Nvvz0AZ3FeIuwMalBtKULQtx9x5oN62pIA1CSle/5Fw5tf6XVAiGL7iUDIqRU4aY7FtfXlDzxbzsMoKLEK2RPg7vuWdE0q/Tnjx/o7xgOCFMqFohpdq++eeG8eaVPfn8Xp1x/lf9Dd87wAxUrXljKRFLtfG+0tXk4OIYD4fGQUE7Jy66p9vmtl/6zwyIxKakuVs9NLhBKhFnpbbyy/JarI1veG/zp813Pb++97tro0pWRvJIFJe1C/t6rS+O2/eybnS/v7K6qhG9/7aI1VzZkpUcaZdjRNfXwHy1QSuWkqwkiAIFYDG4Jwrx0o42R/3jqvnvuX/jUb/d+7Vuvfuuf3/jN1gOf//Jlj37hioQqGEIQo2DUGZHFR+5Z8BdfWNO0uMoFTxAig06Uc9xYKv/IR+Z/+YtrdZ8FLDVEJMyxE/TTgrmRoXRWFyIWy1+zpvSq9dFN27tefb1j2zvdmsh+8U/mffxTSxyfkEfLXYppClfwdevCd19XGqjyu0pOyrlhnGRVFiK4UvkD4sYN/p+/3PvWwUx2WL22N/F33zucLbhFYJudU5mc2t2cfLc59vZ7sc/9857WQ72PfKjJCvmUJxVwMuvIhJuKF8T73SVEdJTUo8b/+vebc6nCTfc99vLmtkRvrr8r9cR/7v+DDz/RO5rUQWNmQBCCUspevbom63LHwf4Pf3h5gcfOrGI+ITaQat0/smZZyRf+38tTShJBEXuWjGcHelLF9lae6yWTdu9w9rWdg2/tGX195+g3fnzo//nqG1cuNT/x6KICMQArYCLMKG/F8mii4MWH0xdfHC2AmmzDD5qs6+EyCws8x6ksD5WAToxNaCV73ebdGZ8QCoAQNAElfqNGmI0+vwW8tyMT1B3TAqkUAQkEYk/XCI95i8X+aDCq7PsenDejgv/8r18oA71BD4fIDJM1Twum+jK/fmxXkAypGBiQIQfyrvsX/cv33n76xY6br28qK4+40gNCBlbAkZD+2rv9X/3Ozg/dWX37fYtHvYJBJIGRgIr+EyMjCIGWaVZqVjmZZcKcoQda+wrffvLIdSusizfUZJSHiKzYQb704tJ/+UXHoY7kZSsCuqHxJPMGkyO0ZCbk/qTTPuA8eHn4oXua6maFWWiaAl2BOurIMoFtK0fKVN4JmdaaJZEjHdlErKBpBAAspXRcVhIB6CiKl4EdKYnomg2Ve5oTw925EjRJgg5kMLGnfCAsD4vbGRFzypnTUF5eHdj6RteLL7f6/eqmWxdmwBFjvTLZU+w38JuPv/vssy1/86eL1l82N+bkxtqfMiigseiLUqwUKdAU6UyksBT1XQdTqWR+/aqIAiKErPJmzQwo9vZ3JHfsS1RHYPb8YJ7luLd3/ONmTmcca5N0+RgQyFOPPT+k34SXzfdduri6ZQhefjNx+L2RAGOxrMa23bmzAwjVgaC+flVJf0/6n37cISSxjsU0lue60vOOmoJj6XCHpRnWK0v9uw5nUSmN9CLo1GNZVhrQdS3nSZV3nbynESW8wsP3rt32Wjey2ndgaNvW9nvvnvnUE7ul7YEYq0xGxADAF77x1uz68P/40ooHemNDR/oMgZ6U48ev53mChACiYm8JBh9TOuOOJO1ogEgQK3aAL1tX+saO4SCILftSdw7mL1lT0rw3hUezBidERE9pWdBEvPXjH/jEDAEyYkPef3us629/1vPm3tE6X/7Td5WtvrQ6J92iwQtSVZVgWaP+x/fXBwL6n/zzodwIGERFvjOOOelF+C6P/T4Wp5ZKmRoZIMbtEEb2ouIvv3HJv//4Nq3UlCwdJUuCgRXLyze9eKQxGJI+7amXe+YsKFt7eVOGbUFULFhDpcJA+Xj+o3+9BQvJb/3NmoA/mMoUkCWOB2GkUp46WliDBFT8qZiVq5DZUbKszKquMls78pVBn0u4tzWzqEErq7I8qU44Es/QukSbiLd+XKacNGBbST9oJogDLbm3WzKLG4Nfuqd24yr/ezs0ZTtSsc/UX3on8ct3+xIjhb/9xOLbr1/w+gttAURVJLRSSirEYmnr2OCKWUOMpey+gdyMupDhM9j2EEkyayT2tQ30do4uaQonhnImirgq3HjVgsaG8COfXWXqDIAEWrpn4K47Zm59sYUUjztQCqDcsA60xT77d+8++fUNf/7o0i27hwVo4ykfJdVx7Q8BCSSrkqhVVeLbuX/EVdIFvuziSImFd9xSLQiBAB3XyRaWXxTe/PxgCGiCD8fQJukNgidVaa2/4KjsSLZKtypA7u9KvbQndMVFJQKLe5bztufTaQbpL7w5cu3qwT++p6H1YDLeFbN0HSWwklJ6RHTCHhJEeen+5Dct//A3GzZePff5X79baQRZARMYGjFpBQ9IkHJcILznnsWf/6tNO3b3BoXQEPpc588evuiLn710/pLqI3v78GhTTAHIEhqF7/k3er/8L+994UNNSxaUvrNjgI6aW57rAumCiAAIQUmVZ77t0irHcTe/OaohapZYuzz8Dz9sax/I+wVJ5hTw3zzQuG5Z8I0tuszLCQbmJncYIoDDXF5GDz0wQ1p63lUFly00Fs6wDrXlsgWXAF1XSU+BC5aioMS/f6IDnexH7m/KArKnGLDgSqW44LhFR+CYUlJQTubjz7Y9+0Ln17+08uJLFw05uZiXG3GyGU+ZuggHDSZIgb1mVX0mndrxdlfY1iAHTpYth59+tj01Gr/ttsY0KAJ2XOU6CgF0IFRYJczv/OLwM9tia2plPpshQAXssXJtz1UY85yc8mLSzehww3UN922M/NsvOru68y57K1ZEBgfzLb2FiDLIEYYUwuWX3k1U+uSshf4MS6L3Bfmm5zBUinXE9p7s2uTIFx6d0dvvDsdzc2ZYynWfemHITyKjZEWF5TegqsqPiFGhdw9mv/Vk21c/vqD/4cXPPNHMBa6vi/gNVVUXGG+5U1TQyGAB+Tx85MtbvvzJxD9+feO+/Uve2dmZd7y5c8pmNZj/8N030PGkpX32zza8+mqbAAzquuspiWwitfUl3tw99OCdC575Veeb+9prGkMzGsMBzRSMOhIwlJPxpe/untO4rrLEJ0EpxZGQWVZiBQz63CPzDGY00O9H4blf+deDB5qdMGkyoN17Y+Xzr40GUPiE5knFwCHgQ92FvK1uvrKss7UgUx4SjmcNTqt+J4X4V8CKVYKdBHjLmqzaej8xDw+7h1oLQdYNElnwamYbPgMkmwOHs0pyAbwkyOWLIyUhq7s5G0/Y9UvDPl0a4O/dm1KuKgZRmVkye6AcUHn2hsGZUR28fH19Y13EdtSRttgb23tTGbsKLKPMnL+6fLQzP3AoqSEBswJwQeWEnL20vLxET/W7Bw+Nzl4WrYgYR3amnKwHCB4rhTCo7MbaUFOp7/D+hAGCyqimwfBs1+/XlFLg4cBQoX2gYIFeIQxPKqtCq2/Q4jGMdRYIERgUssOKfVBXr/tMkRrE7JAj6OyKYdKElsweKodVnD0bpAD0gShFXUdiBgdkjB0XOARaFA2F7DHbIGPsmEClYCjkGDsAGAYtSgYSqqPxmyKtJSpF4CiZUl4K3KKgmIAVaAU0jRUUpIxDoQRMP+rFkAAieMwueDFZsIHLwBRIabYJsBR9OpFiVgwSlIuqoKQGFEFdEaSkEwO3uK5iw04fUACFiYIAFUBOuSnwoqD7UYdxLwE4p7w0eAKwDHQDxUQyUxMl9HicuhiulKAUMo61GSq2tCsaD0oiIwIBEmMxViqBAUEAMCAzE6EtZdH/ZpBBYY63ZGVmW8kCuD7SZbGTGIIAdDxVAMcAIQEEcFAzi0XlhJhXrguKgG1QOgifpjMDK86zywACCAAtIAOFBFbADnsMoIHIg+cDgcc1ssKxXl5QLBcrxngJgYBwvFcHswKQrJhYIJFCmlgkTzszWU/GFxADIhATKOajCc0xjwuAkIh5XPMW50twTIURUk56cxZGV6+KKKEN9aq3X+nWiq21EV326meF5ywq3/zrNpOEVAyErvRmLCzdeEXjyHA24DP6Ogpvb203kRDRBXnptTNmzAwmMmwFja6W0e2bu3ykeQbcduvcoF9PZZxoxDzw7siBPTG/ELYnK+vCV11brdhxcuKV53rsnCTAccDneCqcoNhnuRgPOi5gejTqDar4AIiJhoposnnfIu0EICFpSBrSWOwNURASokaoEeoCBaEg1ATpgjRBAlEQOkpV15h33V7x5K/af/XskXAFmqZgychACDmlVq2NfuZjjZFyn2IlkDRAD9gQ6s5rqrbu6HrjnbZHPz7zsusaM+xoOsWVM3eWuWpp+LevHX7jtdZktkCIAiFuOxuWBSzDfeWNzrfe6slKTwCCAqnhox+dsWPXwGNPtjjSLa3yKcUaogDUhdCINAKNUEMozlZopBGOlUQyIAMhEpIgFEg0maj0pF3wY89jGFNMRztaMHhcTMmyOpa8L0o6I4BBothGwrRwRkWgqanywL6hJ55ortECTADABU9WlVs2eZtfH7jljhnf+96eMqEVfRxpy4GBXHdnqgfkp7qHG2uFC4AAHnA247Z1Z4/0Jm2wBWRMJAWgQKXSXl+/2z6QzQ4oH6CFwmNWwAFyl8yMHDyc/fHTbdXCslAU9a7teWqs1rQo1UjHouQsji8NKvrZwJMCrk+6huWEBOPRvcO6Bf4SPViilZQbZVVGRY1VVuOrqPWVV1uVDcHSSn982AYGDaErWch5hc/cN/P6axsH4jzYkzFIIEFCueuvrGpuTb22vf+RD899ddMwuJIQbZaRUuOGaxtHs+raVVWg+Kc/69QdIoCM8pbMCa9cGtaDgcsurxvtK2TTtkYiy95lq8tnNIUDFdZlG2s7D6U9RwmBOSn396Ruv7zszuvqQyF/e2tWMAADCpizvKSqwV9aZZZXm+XVVmmlFinR/SFhBYRhkpJKqdMibCZCwEmnso5/Ll0xxlREZEpAVyrlssdILpBGxZADM2iaAKDxGJfJ+LNNg5u3j95wedXnHp7z1cH8SHdGCGFptGZlmR4StY3hUr+x8pLarZtao+RjCUBoZ+3+0cyn7lnwd/9+JJ4slGk+xQoAiLivL/vcc62lPktPoijeCIAI9h0Yfe6F9mqfn4uNlBVYIA4eyfzpN5uXzw989oGZTrb8pZcGQkKXwKm0DcSeVIoVIoAC9kB5wBJZgTxnHJM2Kfl/H4nHQ9QAAOjmuZB3GbhYlnL8g3YRUAAYKJCoIN05i8vLEvbB3qH//due6zbWlATFIEBWuqsuju7dN/Krl3oA0C/dO26as3VTFyvFAJ5SoNHWdwf+8lv5f/ri+k/+VT4/lPPpmpRMxLbLqaxrZCloWQIIJCtgRpktqHxOZnJONOjDvLKlDJYasxvKdu7ue6E5uXJ/sjTIqiiOEnpbM+5RKAcVY3/AAkjA2IFEODlCnQK2Ow0YpbHAF4qxExJ1JB1JJ9KJTCSdRLHdvMOqrJzuu6s+GLbuuKTqSHt827aEH4Vj8B131m/bNhIfcNnhvpHCndfW9YzKge6UAqir9y1bEt69M7m/O+E3+Lqr69/ZNUIuFJAvWlbSWGf6A/41K8pmLo62HEgQA+u4blVJaZkZjViXrCorqTNbW9ImCgfkNdeVNtX6Vs2JlEbpN78dFc5YnwmdyCChE5kkDBIGol5cCwkaz4SfA6Gmp+i+eDgcb6qoo5G58d4cYy1RAOLKNn1cW+NLZ73RQS+MBgIonTGCnGJ0wWP2NMU+DpKhUqyYXb9iHfQ85l2ZUl5DiR/z6NpKIXshZpABS0cAyIGXBkZQGqsAE7KpCwSWaVYFEgh5JbPg1NaagDjU6/pA95EYby0x3jURx+Y7nfC4qRD6lCCb0yJvcCyOUSzGkswMKqekA0oHCpFW/FAqdkCaIAjHwj1jmA0iZrZZSVA6EBEBsFRgoiAEj1WBpQQAYAFogtAIAdBTqgDFdDkQoAnCIFTMCsADzrMkAD9p2lQaLf2uCT0Z8C5L4KLdh0fVHY87Z2OALEYcc3PGj9xxCcOje0UVzcyxvAHS0a8rGD+kx4EvOJ5zGn/UHF2QRktTx96djsoTYQBycdE4lqwuPo+Mx3iAx7LAx8AeTGNtRscuLP7HYx7p0b1eZNvYIFQc+3gijjmr4+YoAFzQHkvTCXI8JZVPjWOH43DffIwH77tg3Gsfpy8eZc/7xjn1IMfnlE7Dfvx9JfSUjfkJ8u8U9OJTQL4niyC/MA8OpzNQ5LwWlp4HUDafNbl8nkRhcoQ+96KKDyxjPghPuqf/Yuu5YLvnd0no32uinBVqdI4iNZUHsP9e6O6Tn+0zQdqde83DtEn0CR1WzvGkOk8sPPdOtdNP6Kktb1JW0bk/Zfz3/UUwfQ1X/sscXJP9ykSuJ/h9s5c/gAIxkeY9dCFl8/eFo9NCkBP6EtDUmpv8/4yZLLfoQlJqspbTNG41nuqDIqeL2RqDmkj/yPc/uQgnEGMcB/OPz/gE22M8s3His6NPXuzRiydy31P04j66i8eNJThptPcHEmGsRPK4HNHxa4cTLj6eJseqbI89ehwB4P8CmqEqatodrN0AAAAASUVORK5CYII=";
const BG_TONES = ["#3d1020","#1a1a3d","#0d2e1a","#2e1a0d","#0d2a2e","#2e0d20","#1a2e0d","#2e200d"];

function toBase64(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
}

function printInNewTab(r) {
  const rows = r.items.map(i =>
    `<tr><td>${i.cat_name||i.catName}</td><td style="text-align:center">${i.qty}</td><td>&#8377;${i.price.toLocaleString("en-IN")}</td><td style="text-align:right;font-weight:600">&#8377;${i.subtotal.toLocaleString("en-IN")}</td></tr>`
  ).join("");
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Bill #${r.id} - Sri Ganda Sarees</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Georgia',serif;background:#fff;color:#1a0008;padding:0}
  .wrap{max-width:520px;margin:0 auto;padding:40px 36px;border:2px solid #8b1a2e;border-radius:4px;margin-top:20px}
  .header{text-align:center;border-bottom:2px solid #c9922a;padding-bottom:20px;margin-bottom:20px}
  .logo-row{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:4px}
  .logo-img{width:60px;height:60px;object-fit:contain}
  .store-name{font-size:26px;font-weight:700;color:#8b1a2e;letter-spacing:1px}
  .store-sub{font-size:11px;color:#c9922a;letter-spacing:3px;text-transform:uppercase;margin-top:3px}
  .bill-num{font-size:12px;color:#888;margin-top:8px}
  .cust{background:#fdf8f0;border:1px solid #e8d5b0;border-radius:4px;padding:12px 16px;font-size:13px;margin-bottom:18px;line-height:1.7;color:#3a1a08}
  .cust strong{font-size:14px;color:#8b1a2e}
  table{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px}
  th{background:#8b1a2e;color:#f5d98a;padding:9px 10px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.8px}
  td{padding:10px;border-bottom:1px solid #f0ddc8}
  tr:nth-child(even) td{background:#fdf8f2}
  .total-row{display:flex;justify-content:space-between;align-items:center;padding:14px 10px;background:#8b1a2e;color:#f5d98a;font-weight:700;font-size:17px;border-radius:2px;margin-top:4px}
  .footer{text-align:center;font-size:13px;color:#b0886a;margin-top:20px;padding-top:14px;border-top:1px dashed #e0c8a0;line-height:1.8;font-style:italic}
  .ornament{color:#c9922a;font-size:18px;letter-spacing:4px}
  @media print{@page{margin:10mm} .wrap{border:none;margin:0;padding:20px}}
</style></head>
<body><div class="wrap">
  <div class="header">
    <div class="logo-row">
      <img src="${LOGO_SRC}" class="logo-img" alt="Sri Ganda Sarees"/>
      <div><div class="store-name">Sri Ganda Sarees</div><div class="store-sub">est. with elegance</div></div>
    </div>
    <div class="bill-num">Bill #${r.id} &nbsp;&bull;&nbsp; ${r.date} &nbsp;&bull;&nbsp; ${r.time}</div>
  </div>
  <div class="cust"><strong>${r.customer}</strong>${r.phone ? `<br/>&#128222; ${r.phone}` : ""}</div>
  <table>
    <thead><tr><th>Saree</th><th style="text-align:center">Qty</th><th>Rate</th><th style="text-align:right">Amount</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="total-row"><span>&#9670; Total Amount</span><span>&#8377;${r.total.toLocaleString("en-IN")}</span></div>
  <div class="footer"><div class="ornament">&#10023; &#10023; &#10023;</div>Thank you for choosing Sri Ganda Sarees<br/>We hope to see you again soon!</div>
</div>
<script>window.onload=function(){window.print()}<\/script>
</body></html>`;
  const blob = new Blob([html], { type: "text/html" });
  window.open(URL.createObjectURL(blob), "_blank");
}

export default function App() {
  const [categories, setCategories] = useState([]);
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("dashboard");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [receiptItems, setReceiptItems] = useState([{ catId: "", qty: 1 }]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [billReceipt, setBillReceipt] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();
  const editFileRef = useRef();

  // Load data from API
  useEffect(() => {
    Promise.all([
      fetch(`${API}/categories`).then(r => r.json()),
      fetch(`${API}/receipts`).then(r => r.json()),
    ]).then(([cats, recs]) => {
      setCategories(cats);
      setReceipts(recs);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const totalStock = categories.reduce((s, c) => s + c.stock, 0);
  const totalSold = receipts.reduce((s, r) => s + r.items.reduce((a, i) => a + i.qty, 0), 0);
  const totalRevenue = receipts.reduce((s, r) => s + r.total, 0);
  const lowStock = categories.filter(c => c.stock < 5);

  const openModal = (type, payload = {}) => { setModal(type); setForm({ ...payload }); };
  const closeModal = () => { setModal(null); setForm({}); };
  const handleImg = async (e) => { const f = e.target.files[0]; if (!f) return; const b = await toBase64(f); setForm(p => ({ ...p, image: b })); };

  const addCategory = async () => {
    if (!form.name) return;
    setSaving(true);
    const res = await fetch(`${API}/categories`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const newCat = await res.json();
    setCategories(p => [...p, newCat]);
    setSaving(false); closeModal();
  };

  const editCategory = async () => {
    setSaving(true);
    const res = await fetch(`${API}/categories/${form.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const updated = await res.json();
    setCategories(p => p.map(c => c.id === updated.id ? updated : c));
    setSaving(false); closeModal();
  };

  const deleteCategory = (id) => { const cat = categories.find(c => c.id === id); openModal("confirmDelete", { id, name: cat?.name }); };
  const confirmDelete = async () => {
    await fetch(`${API}/categories/${form.id}`, { method: "DELETE" });
    setCategories(p => p.filter(c => c.id !== form.id));
    closeModal();
  };

  const addStock = async () => {
    const qty = parseInt(form.addQty) || 0;
    const res = await fetch(`${API}/categories/${form.id}/add-stock`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ qty }) });
    const updated = await res.json();
    setCategories(p => p.map(c => c.id === updated.id ? updated : c));
    closeModal();
  };

  const reduceStock = async () => {
    const qty = parseInt(form.reduceQty) || 0;
    const res = await fetch(`${API}/categories/${form.id}/reduce-stock`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ qty }) });
    if (!res.ok) { const e = await res.json(); setForm(p => ({ ...p, error: e.error })); return; }
    const updated = await res.json();
    setCategories(p => p.map(c => c.id === updated.id ? updated : c));
    closeModal();
  };

  const calcTotal = () => receiptItems.reduce((s, i) => { const c = categories.find(x => x.id === parseInt(i.catId)); return s + (c ? c.price * (parseInt(i.qty) || 0) : 0); }, 0);

  const generateReceipt = async () => {
    const valid = receiptItems.filter(i => i.catId && parseInt(i.qty) > 0);
    if (!valid.length || !customerName.trim()) return;
    const items = valid.map(i => { const c = categories.find(x => x.id === parseInt(i.catId)); return { catId: parseInt(i.catId), catName: c.name, qty: parseInt(i.qty), price: c.price, subtotal: c.price * parseInt(i.qty) }; });
    setSaving(true);
    const res = await fetch(`${API}/receipts`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer: customerName, phone: customerPhone, items }) });
    const receipt = await res.json();
    setReceipts(p => [receipt, ...p]);
    // Update local stock counts
    setCategories(p => p.map(c => { const it = items.find(i => i.catId === c.id); return it ? { ...c, stock: Math.max(0, c.stock - it.qty) } : c; }));
    setBillReceipt(receipt);
    setReceiptItems([{ catId: "", qty: 1 }]); setCustomerName(""); setCustomerPhone("");
    setSaving(false);
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", sym: "◈" },
    { id: "inventory", label: "Inventory", sym: "⊞" },
    { id: "receipt", label: "New Bill", sym: "◧" },
    { id: "history", label: "History", sym: "≡" },
  ];

  if (loading) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", background:"#3a0816", flexDirection:"column", gap:16 }}>
      <img src={LOGO_SRC} style={{ width:90, height:90, objectFit:"contain", filter:"drop-shadow(0 2px 12px rgba(201,146,42,0.5))" }} alt="Logo"/>
      <div style={{ fontFamily:"Georgia,serif", color:"#f5d98a", fontSize:18, letterSpacing:2 }}>Loading Sri Ganda Sarees...</div>
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --maroon:#6b1228;--maroon2:#8b1a2e;--maroon3:#4a0c1e;--maroon4:#3a0816;
          --gold:#c9922a;--gold2:#f5d98a;--gold3:#e8c060;--gold4:#a87820;
          --cream:#fdf8f0;--cream2:#f5ece0;--cream3:#ede0cc;
          --text:#1a0008;--text2:#5a3040;--text3:#9a7080;
          --border:rgba(201,146,42,0.25);--borderS:rgba(201,146,42,0.5);
          --r:12px;--rs:8px;
          --sh:0 2px 12px rgba(58,8,22,0.12),0 1px 4px rgba(58,8,22,0.08);
          --shM:0 8px 32px rgba(58,8,22,0.2),0 2px 8px rgba(58,8,22,0.12);
        }
        body{background:var(--cream);font-family:'Jost',sans-serif;color:var(--text);min-height:100vh;-webkit-font-smoothing:antialiased}
        .layout{display:flex;min-height:100vh}
        .sidebar{width:240px;background:var(--maroon4);display:flex;flex-direction:column;position:sticky;top:0;height:100vh;flex-shrink:0;border-right:1px solid rgba(201,146,42,0.2)}
        .sb-brand{padding:22px 20px 18px;border-bottom:1px solid rgba(201,146,42,0.15);display:flex;flex-direction:column;align-items:center;text-align:center}
        .sb-logo{width:72px;height:72px;object-fit:contain;margin-bottom:10px;filter:drop-shadow(0 2px 8px rgba(201,146,42,0.4))}
        .sb-name{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:700;color:var(--gold2);letter-spacing:1px;line-height:1.2}
        .sb-sub{font-size:9px;color:var(--gold4);letter-spacing:3px;text-transform:uppercase;margin-top:3px}
        .sb-orn{color:var(--gold4);font-size:12px;letter-spacing:4px;margin-top:6px;opacity:.7}
        .nav{padding:12px 10px;flex:1}
        .ni{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:var(--rs);font-size:13px;font-weight:500;cursor:pointer;color:rgba(245,217,138,0.55);transition:all .18s;margin-bottom:3px;letter-spacing:.3px;border:1px solid transparent}
        .ni:hover{color:var(--gold2);background:rgba(201,146,42,0.08);border-color:rgba(201,146,42,0.15)}
        .ni.active{color:var(--maroon4);background:var(--gold);border-color:var(--gold3);font-weight:600}
        .ni-sym{font-size:16px;width:18px;text-align:center}
        .sb-foot{padding:14px 20px;border-top:1px solid rgba(201,146,42,0.15);text-align:center}
        .sb-stk-lbl{font-size:10px;color:var(--gold4);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:4px}
        .sb-stk-val{font-family:'Cormorant Garamond',serif;font-size:30px;color:var(--gold2);font-weight:600;line-height:1}
        .sb-stk-u{font-size:11px;color:var(--gold4);font-family:'Jost',sans-serif}
        .main{flex:1;min-width:0;display:flex;flex-direction:column}
        .topbar{padding:16px 28px;background:var(--maroon3);display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:10;border-bottom:2px solid var(--gold4)}
        .tp-title{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:var(--gold2);letter-spacing:.5px}
        .tp-date{font-size:11px;color:var(--gold4);margin-top:1px;letter-spacing:.3px}
        .content{padding:24px 28px;background:var(--cream);flex:1}
        .btn{display:inline-flex;align-items:center;gap:7px;padding:9px 20px;border-radius:var(--rs);font-size:13px;font-family:'Jost',sans-serif;font-weight:600;cursor:pointer;border:none;transition:all .18s;letter-spacing:.3px}
        .btn:disabled{opacity:.6;cursor:not-allowed}
        .btn-gold{background:var(--gold);color:var(--maroon4)}.btn-gold:hover:not(:disabled){background:var(--gold3);transform:translateY(-1px);box-shadow:0 4px 16px rgba(201,146,42,0.3)}
        .btn-outline{background:transparent;color:var(--maroon2);border:1.5px solid var(--maroon2)}.btn-outline:hover{background:rgba(139,26,46,0.06)}
        .btn-ghost{background:transparent;color:var(--text2);border:1px solid var(--borderS)}.btn-ghost:hover{background:var(--cream2)}
        .btn-danger{background:transparent;color:#9b2020;border:1px solid #e0b0b0}.btn-danger:hover{background:#fdf0ef}
        .btn-green{background:#edf7f2;color:#1a7a48;border:1px solid #b8deca}.btn-green:hover{background:#ddf0e8}
        .btn-amber{background:#fef5e7;color:#a05c0a;border:1px solid #f5dca0}.btn-amber:hover{background:#fdedc0}
        .btn-sm{padding:6px 13px;font-size:12px;border-radius:6px}
        .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:24px}
        .sc{background:var(--maroon3);border:1px solid rgba(201,146,42,0.2);border-radius:var(--r);padding:18px 20px;box-shadow:var(--sh);position:relative;overflow:hidden}
        .sc::after{content:'';position:absolute;top:-16px;right:-16px;width:64px;height:64px;border-radius:50%;background:rgba(201,146,42,0.08)}
        .sc-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
        .sc-lbl{font-size:11px;text-transform:uppercase;letter-spacing:1.2px;color:var(--gold4);font-weight:600}
        .sc-chip{padding:4px 9px;border-radius:20px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;background:rgba(201,146,42,0.15);color:var(--gold3)}
        .sc-val{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:600;color:var(--gold2);line-height:1;margin-bottom:3px}
        .sc-sub{font-size:11px;color:var(--gold4)}
        .cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}
        .cc{background:var(--cream);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;box-shadow:var(--sh);transition:transform .2s,box-shadow .2s}
        .cc:hover{transform:translateY(-3px);box-shadow:var(--shM);border-color:var(--borderS)}
        .ci{height:170px;position:relative;overflow:hidden}
        .ci img{width:100%;height:100%;object-fit:cover;display:block}
        .ci-ph{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
        .ci-ph .em{font-size:40px}.ci-ph p{font-size:12px;color:var(--text3);font-family:'Cormorant Garamond',serif;font-style:italic}
        .stock-pill{position:absolute;top:10px;right:10px;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:600}
        .sp-ok{background:rgba(26,122,72,0.15);color:#1a7a48;backdrop-filter:blur(8px)}
        .sp-warn{background:rgba(160,92,10,0.18);color:#a05c0a;backdrop-filter:blur(8px)}
        .sp-low{background:rgba(139,26,46,0.18);color:var(--maroon2);backdrop-filter:blur(8px)}
        .cb{padding:15px 16px}
        .cn{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:600;color:var(--maroon2);margin-bottom:3px}
        .cd{font-size:12px;color:var(--text2);line-height:1.55;min-height:36px;margin-bottom:12px;font-weight:300}
        .cp-row{margin-bottom:12px}
        .cp-val{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:600;color:var(--gold4)}
        .cp-unit{font-size:11px;color:var(--text3);font-family:'Jost',sans-serif;margin-left:2px}
        .ca{display:flex;gap:6px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--border)}
        .bw{background:var(--cream);border:1px solid var(--border);border-radius:var(--r);padding:20px 22px;box-shadow:var(--sh)}
        .bw-title{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:var(--maroon2);margin-bottom:16px}
        .br{display:flex;align-items:center;gap:12px;margin-bottom:11px}
        .blbl{font-size:13px;width:130px;flex-shrink:0;color:var(--text2);font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .btr{flex:1;height:7px;background:var(--cream2);border-radius:20px;overflow:hidden}
        .bf{height:100%;border-radius:20px;transition:width .5s}
        .bnum{font-size:12px;font-weight:600;color:var(--text2);width:36px;text-align:right;flex-shrink:0}
        .alert{display:flex;align-items:center;gap:10px;padding:11px 16px;border-radius:var(--rs);font-size:13px;margin-bottom:8px;font-weight:500}
        .al-w{background:#fef5e7;color:#a05c0a;border:1px solid #f5dca0}
        .bs{background:var(--cream);border:1px solid var(--border);border-radius:var(--r);padding:20px;margin-bottom:18px;box-shadow:var(--sh)}
        .shd{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--gold4);margin-bottom:16px;display:flex;justify-content:space-between;align-items:center}
        .ig{display:grid;grid-template-columns:1fr 64px 96px 30px;gap:10px;align-items:center;margin-bottom:9px}
        .is,.ii{background:var(--cream2);border:1.5px solid var(--border);border-radius:var(--rs);padding:9px 11px;color:var(--text);font-size:13px;font-family:'Jost',sans-serif;outline:none;width:100%;transition:border-color .15s}
        .is:focus,.ii:focus{border-color:var(--gold)}
        .ia{font-size:13px;font-weight:600;color:var(--gold4);text-align:right}
        .trow{display:flex;justify-content:space-between;align-items:center;padding-top:14px;margin-top:6px;border-top:1.5px solid var(--border)}
        .tlbl{font-size:13px;color:var(--text2);font-weight:500}
        .tval{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:600;color:var(--gold4)}
        .rcp{background:#fff;border:2px solid var(--maroon2);border-radius:var(--r);padding:26px;max-width:500px;box-shadow:var(--shM)}
        .rcp-hdr{text-align:center;padding-bottom:16px;margin-bottom:16px;border-bottom:1.5px solid var(--gold4)}
        .rcp-logo-row{display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:6px}
        .rcp-logo{width:48px;height:48px;object-fit:contain}
        .rcp-name{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:var(--maroon2);letter-spacing:1px}
        .rcp-sub{font-size:10px;color:var(--gold4);letter-spacing:2.5px;text-transform:uppercase}
        .rcp-num{font-size:12px;color:var(--text3);margin-top:8px}
        .rcp-cust{background:var(--cream);border:1px solid var(--border);border-radius:var(--rs);padding:11px 14px;font-size:13px;margin-bottom:16px;color:var(--text2);line-height:1.7}
        .rcp-cust strong{font-size:15px;color:var(--maroon2);font-family:'Cormorant Garamond',serif}
        .rt{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:12px}
        .rt th{background:var(--maroon2);color:var(--gold2);padding:9px 10px;text-align:left;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.7px}
        .rt td{padding:9px 10px;border-bottom:1px solid var(--border);color:var(--text)}
        .rt tr:nth-child(even) td{background:var(--cream)}
        .rtot{display:flex;justify-content:space-between;font-weight:700;font-size:16px;padding:12px 14px;background:var(--maroon2);color:var(--gold2);border-radius:var(--rs);margin-top:4px}
        .rft{text-align:center;font-size:14px;color:var(--text3);margin-top:16px;padding-top:14px;border-top:1px dashed var(--border);line-height:1.8;font-family:'Cormorant Garamond',serif;font-style:italic}
        .orn-txt{color:var(--gold4);letter-spacing:4px}
        .hi{background:var(--cream);border:1px solid var(--border);border-radius:var(--r);padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:10px;box-shadow:var(--sh);transition:box-shadow .18s}
        .hi:hover{box-shadow:var(--shM);border-color:var(--borderS)}
        .hn{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:17px;color:var(--maroon2);margin-bottom:3px}
        .hm{font-size:12px;color:var(--text3)}
        .htags{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
        .htag{background:rgba(139,26,46,0.07);border:1px solid rgba(139,26,46,0.12);border-radius:20px;padding:3px 9px;font-size:11px;color:var(--maroon2);font-weight:500}
        .hr2{text-align:right;flex-shrink:0}
        .ham{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:600;color:var(--gold4)}
        .hdt{font-size:11px;color:var(--text3);margin-bottom:8px}
        .overlay{position:fixed;inset:0;background:rgba(58,8,22,0.55);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:200;padding:20px}
        .modal{background:var(--cream);border:1px solid var(--borderS);border-radius:16px;padding:26px;width:460px;max-width:100%;box-shadow:0 24px 60px rgba(58,8,22,0.3)}
        .mh{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;padding-bottom:14px;border-bottom:1px solid var(--border)}
        .mt{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:600;color:var(--maroon2)}
        .mx{width:32px;height:32px;background:var(--cream2);border:none;border-radius:8px;cursor:pointer;font-size:15px;color:var(--text2);display:flex;align-items:center;justify-content:center}
        .mx:hover{background:var(--cream3)}
        .fg{margin-bottom:15px}
        .fl{display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:var(--text3);margin-bottom:6px}
        .fi{width:100%;background:var(--cream2);border:1.5px solid var(--border);border-radius:var(--rs);padding:10px 13px;color:var(--text);font-size:14px;font-family:'Jost',sans-serif;outline:none;transition:border-color .15s}
        .fi:focus{border-color:var(--gold)}
        .fr{display:flex;gap:12px}.fr .fg{flex:1}
        .ma{display:flex;gap:10px;justify-content:flex-end;margin-top:20px}
        .ib{width:100%;height:150px;background:var(--cream2);border:2px dashed var(--border);border-radius:var(--rs);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:all .18s;position:relative;overflow:hidden}
        .ib:hover{border-color:var(--gold)}
        .ib img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
        .ib-ov{position:absolute;inset:0;background:rgba(58,8,22,0.5);display:flex;align-items:center;justify-content:center;color:var(--gold2);font-size:13px;font-weight:600;opacity:0;transition:opacity .18s}
        .ib:hover .ib-ov{opacity:1}
        .ib-ic{font-size:28px}.ib-ht{font-size:12px;color:var(--text3);font-weight:500}
        .empty{text-align:center;padding:48px 20px;color:var(--text3)}
        .empty .ei{font-size:40px;margin-bottom:12px}
        .empty p{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:16px}
        .db-badge{display:inline-flex;align-items:center;gap:5px;background:rgba(26,122,72,0.12);color:#1a7a48;border:1px solid #b8deca;border-radius:20px;padding:4px 10px;font-size:11px;font-weight:600}
        .db-dot{width:6px;height:6px;border-radius:50%;background:#1a7a48}
      `}</style>

      <div className="layout">
        <aside className="sidebar">
          <div className="sb-brand">
            <img src={LOGO_SRC} className="sb-logo" alt="Sri Ganda Sarees"/>
            <div className="sb-name">Sri Ganda<br/>Sarees</div>
            <div className="sb-sub">Store Management</div>
            <div className="sb-orn">✦ ✦ ✦</div>
          </div>
          <nav className="nav">
            {navItems.map(n => (
              <div key={n.id} className={`ni ${page===n.id?"active":""}`} onClick={() => setPage(n.id)}>
                <span className="ni-sym">{n.sym}</span>{n.label}
              </div>
            ))}
          </nav>
          <div className="sb-foot">
            <div style={{marginBottom:10}}><span className="db-badge"><span className="db-dot"/>SQLite</span></div>
            <div className="sb-stk-lbl">Total Stock</div>
            <div className="sb-stk-val">{totalStock}<span className="sb-stk-u"> pcs</span></div>
          </div>
        </aside>

        <div className="main">
          <div className="topbar">
            <div>
              <div className="tp-title">{{ dashboard:"Dashboard", inventory:"Inventory", receipt:"New Bill", history:"Bill History" }[page]}</div>
              <div className="tp-date">{new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
            </div>
            <div style={{display:"flex",gap:10}}>
              {page==="inventory" && <button className="btn btn-gold" onClick={() => openModal("addCat")}>+ Add Category</button>}
              {page==="receipt" && billReceipt && <button className="btn btn-gold" onClick={() => printInNewTab(billReceipt)}>🖨 Print Receipt</button>}
            </div>
          </div>

          <div className="content">

            {page==="dashboard" && <>
              <div className="stats">
                {[
                  {l:"Categories",v:categories.length,s:"saree types",chip:"Types"},
                  {l:"Total Stock",v:totalStock,s:"pieces",chip:"Stock"},
                  {l:"Sold",v:totalSold,s:"all time",chip:"Sales"},
                  {l:"Revenue",v:`₹${(totalRevenue/1000).toFixed(1)}k`,s:"total earned",chip:"Revenue"},
                ].map((x,i)=>(
                  <div key={i} className="sc">
                    <div className="sc-top"><div className="sc-lbl">{x.l}</div><div className="sc-chip">{x.chip}</div></div>
                    <div className="sc-val">{x.v}</div>
                    <div className="sc-sub">{x.s}</div>
                  </div>
                ))}
              </div>
              {lowStock.length>0&&<div style={{marginBottom:20}}>{lowStock.map(c=><div key={c.id} className="alert al-w">⚠ <strong>{c.name}</strong> — only {c.stock} left in stock</div>)}</div>}
              <div className="bw">
                <div className="bw-title">Stock by Category</div>
                {categories.map(c=>(
                  <div key={c.id} className="br">
                    <div className="blbl">{c.name}</div>
                    <div className="btr"><div className="bf" style={{width:`${totalStock>0?Math.min(100,(c.stock/totalStock)*300):0}%`,background:c.stock===0?"#c0392b":c.stock<5?"#a05c0a":"var(--gold)"}}/></div>
                    <div className="bnum">{c.stock}</div>
                  </div>
                ))}
              </div>
            </>}

            {page==="inventory" && <>
              <div className="cat-grid">
                {categories.map((c,idx)=>{
                  const bg=BG_TONES[idx%BG_TONES.length];
                  const sc=c.stock===0?"sp-low":c.stock<5?"sp-warn":"sp-ok";
                  const st=c.stock===0?"Out of stock":c.stock<5?`Only ${c.stock} left`:`${c.stock} in stock`;
                  return(
                    <div key={c.id} className="cc">
                      <div className="ci" style={{background:bg}}>
                        {c.image?<img src={c.image} alt={c.name}/>:<div className="ci-ph"><span className="em">🪡</span><p>No photo yet</p></div>}
                        <span className={`stock-pill ${sc}`}>{st}</span>
                      </div>
                      <div className="cb">
                        <div className="cn">{c.name}</div>
                        <div className="cd">{c.description||"No description."}</div>
                        <div className="cp-row"><span className="cp-val">₹{c.price.toLocaleString("en-IN")}<span className="cp-unit">/ piece</span></span></div>
                        <div className="ca">
                          <button className="btn btn-green btn-sm" onClick={()=>openModal("addStock",{id:c.id,name:c.name,addQty:""})}>+ Stock</button>
                          <button className="btn btn-amber btn-sm" onClick={()=>openModal("reduceStock",{id:c.id,name:c.name,currentStock:c.stock,reduceQty:""})}>− Stock</button>
                          <button className="btn btn-ghost btn-sm" onClick={()=>openModal("editCat",{...c})}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={()=>deleteCategory(c.id)}>Delete</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {categories.length===0&&<div className="empty"><div className="ei">📦</div><p>No categories yet.</p></div>}
            </>}

            {page==="receipt" && <>
              <div className="bs">
                <div className="shd">Customer Details</div>
                <div className="fr">
                  <div className="fg"><label className="fl">Customer Name *</label><input className="fi" placeholder="e.g. Priya Sharma" value={customerName} onChange={e=>setCustomerName(e.target.value)}/></div>
                  <div className="fg"><label className="fl">Phone Number</label><input className="fi" placeholder="9876543210" value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)}/></div>
                </div>
              </div>
              <div className="bs">
                <div className="shd">Items Purchased <button className="btn btn-ghost btn-sm" onClick={()=>setReceiptItems(p=>[...p,{catId:"",qty:1}])}>+ Add Row</button></div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 64px 96px 30px",gap:10,marginBottom:8}}>
                  {["Saree","Qty","Amount",""].map((h,i)=><div key={i} style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"1px",color:"var(--text3)"}}>{h}</div>)}
                </div>
                {receiptItems.map((item,idx)=>{
                  const cat=categories.find(c=>c.id===parseInt(item.catId));
                  return(
                    <div key={idx} className="ig">
                      <select className="is" value={item.catId} onChange={e=>setReceiptItems(p=>p.map((r,i)=>i===idx?{...r,catId:e.target.value}:r))}>
                        <option value="">Select saree...</option>
                        {categories.map(c=><option key={c.id} value={c.id}>{c.name} — ₹{c.price}</option>)}
                      </select>
                      <input className="ii" type="number" min="1" value={item.qty} onChange={e=>setReceiptItems(p=>p.map((r,i)=>i===idx?{...r,qty:e.target.value}:r))}/>
                      <div className="ia">{cat?`₹${(cat.price*(parseInt(item.qty)||0)).toLocaleString("en-IN")}`:"—"}</div>
                      {receiptItems.length>1?<button className="btn btn-danger btn-sm" style={{padding:"6px 8px"}} onClick={()=>setReceiptItems(p=>p.filter((_,i)=>i!==idx))}>✕</button>:<div/>}
                    </div>
                  );
                })}
                <div className="trow">
                  <span className="tlbl">Grand Total</span>
                  <span className="tval">₹{calcTotal().toLocaleString("en-IN")}</span>
                </div>
                <div style={{display:"flex",justifyContent:"flex-end",marginTop:16}}>
                  <button className="btn btn-gold" disabled={saving} onClick={generateReceipt}>{saving?"Saving...":"Generate Bill →"}</button>
                </div>
              </div>
              {billReceipt&&(
                <div className="rcp">
                  <div className="rcp-hdr">
                    <div className="rcp-logo-row"><img src={LOGO_SRC} className="rcp-logo" alt="Logo"/><div><div className="rcp-name">Sri Ganda Sarees</div><div className="rcp-sub">elegance in every drape</div></div></div>
                    <div className="rcp-num">Bill #{billReceipt.id} · {billReceipt.date} · {billReceipt.time}</div>
                  </div>
                  <div className="rcp-cust"><strong>{billReceipt.customer}</strong>{billReceipt.phone&&<><br/>📞 {billReceipt.phone}</>}</div>
                  <table className="rt">
                    <thead><tr><th>Saree</th><th>Qty</th><th>Rate</th><th>Total</th></tr></thead>
                    <tbody>{billReceipt.items.map((it,i)=><tr key={i}><td>{it.cat_name||it.catName}</td><td>{it.qty}</td><td>₹{it.price.toLocaleString("en-IN")}</td><td>₹{it.subtotal.toLocaleString("en-IN")}</td></tr>)}</tbody>
                  </table>
                  <div className="rtot"><span>✦ Total Amount</span><span>₹{billReceipt.total.toLocaleString("en-IN")}</span></div>
                  <div className="rft"><span className="orn-txt">✦ ✦ ✦</span><br/>Thank you for choosing Sri Ganda Sarees<br/>We hope to see you again!</div>
                </div>
              )}
            </>}

            {page==="history" && <>
              <div style={{fontSize:12,color:"var(--text3)",marginBottom:18,fontWeight:500,textTransform:"uppercase",letterSpacing:"1px"}}>{receipts.length} Bills Generated</div>
              {receipts.length===0&&<div className="empty"><div className="ei">🧾</div><p>No bills yet.</p></div>}
              {receipts.map(r=>(
                <div key={r.id} className="hi">
                  <div>
                    <div className="hn">{r.customer}</div>
                    <div className="hm">Bill #{r.id}{r.phone&&` · ${r.phone}`}</div>
                    <div className="htags">{r.items.map((it,i)=><span key={i} className="htag">{it.cat_name||it.catName} ×{it.qty}</span>)}</div>
                  </div>
                  <div className="hr2">
                    <div className="hdt">{r.date} · {r.time}</div>
                    <div className="ham">₹{r.total.toLocaleString("en-IN")}</div>
                    <button className="btn btn-outline btn-sm" style={{marginTop:8}} onClick={()=>printInNewTab(r)}>🖨 Reprint</button>
                  </div>
                </div>
              ))}
            </>}
          </div>
        </div>
      </div>

      {modal==="confirmDelete"&&(
        <div className="overlay" onClick={closeModal}>
          <div className="modal" style={{maxWidth:380}} onClick={e=>e.stopPropagation()}>
            <div className="mh"><div className="mt">Delete Category?</div><button className="mx" onClick={closeModal}>✕</button></div>
            <p style={{fontSize:14,color:"var(--text2)",marginBottom:20,lineHeight:1.7}}>Are you sure you want to delete <strong style={{color:"var(--maroon2)"}}>{form.name}</strong>? This cannot be undone.</p>
            <div className="ma"><button className="btn btn-ghost" onClick={closeModal}>Cancel</button><button className="btn btn-danger" onClick={confirmDelete}>Yes, Delete</button></div>
          </div>
        </div>
      )}

      {modal==="addCat"&&(
        <div className="overlay" onClick={closeModal}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="mh"><div className="mt">Add New Category</div><button className="mx" onClick={closeModal}>✕</button></div>
            <div className="fg">
              <label className="fl">Product Photo</label>
              <div className="ib" onClick={()=>fileRef.current.click()}>
                {form.image&&<img src={form.image} alt="preview"/>}
                <div className="ib-ov">📷 Change Photo</div>
                {!form.image&&<><div className="ib-ic">📷</div><div className="ib-ht">Click to upload</div></>}
              </div>
              <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleImg}/>
            </div>
            <div className="fg"><label className="fl">Category Name *</label><input className="fi" placeholder="e.g. Mysore Silk" value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
            <div className="fg"><label className="fl">Description</label><input className="fi" placeholder="Short description" value={form.description||""} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/></div>
            <div className="fr">
              <div className="fg"><label className="fl">Initial Stock</label><input className="fi" type="number" min="0" placeholder="0" value={form.stock||""} onChange={e=>setForm(f=>({...f,stock:e.target.value}))}/></div>
              <div className="fg"><label className="fl">Price (₹)</label><input className="fi" type="number" min="0" placeholder="0" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></div>
            </div>
            <div className="ma"><button className="btn btn-ghost" onClick={closeModal}>Cancel</button><button className="btn btn-gold" disabled={saving} onClick={addCategory}>{saving?"Saving...":"Add Category"}</button></div>
          </div>
        </div>
      )}

      {modal==="editCat"&&(
        <div className="overlay" onClick={closeModal}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="mh"><div className="mt">Edit — {form.name}</div><button className="mx" onClick={closeModal}>✕</button></div>
            <div className="fg">
              <label className="fl">Product Photo</label>
              <div className="ib" onClick={()=>editFileRef.current.click()}>
                {form.image&&<img src={form.image} alt="preview"/>}
                <div className="ib-ov">📷 Change</div>
                {!form.image&&<><div className="ib-ic">📷</div><div className="ib-ht">Click to upload</div></>}
              </div>
              <input ref={editFileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleImg}/>
              {form.image&&<button className="btn btn-danger btn-sm" style={{marginTop:8}} onClick={()=>setForm(f=>({...f,image:null}))}>Remove Photo</button>}
            </div>
            <div className="fg"><label className="fl">Name</label><input className="fi" value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
            <div className="fg"><label className="fl">Description</label><input className="fi" value={form.description||""} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/></div>
            <div className="fg"><label className="fl">Price (₹)</label><input className="fi" type="number" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/></div>
            <div className="ma"><button className="btn btn-ghost" onClick={closeModal}>Cancel</button><button className="btn btn-gold" disabled={saving} onClick={editCategory}>{saving?"Saving...":"Save Changes"}</button></div>
          </div>
        </div>
      )}

      {modal==="addStock"&&(
        <div className="overlay" onClick={closeModal}>
          <div className="modal" style={{maxWidth:380}} onClick={e=>e.stopPropagation()}>
            <div className="mh"><div className="mt">Add Stock</div><button className="mx" onClick={closeModal}>✕</button></div>
            <p style={{fontSize:13,color:"var(--text2)",marginBottom:16}}>Adding arrivals for <strong style={{color:"var(--maroon2)"}}>{form.name}</strong></p>
            <div className="fg"><label className="fl">Number of New Sarees</label><input className="fi" type="number" min="1" autoFocus placeholder="e.g. 10" value={form.addQty||""} onChange={e=>setForm(f=>({...f,addQty:e.target.value}))}/></div>
            <div className="ma"><button className="btn btn-ghost" onClick={closeModal}>Cancel</button><button className="btn btn-gold" onClick={addStock}>Add to Stock</button></div>
          </div>
        </div>
      )}

      {modal==="reduceStock"&&(
        <div className="overlay" onClick={closeModal}>
          <div className="modal" style={{maxWidth:380}} onClick={e=>e.stopPropagation()}>
            <div className="mh"><div className="mt">Reduce Stock</div><button className="mx" onClick={closeModal}>✕</button></div>
            <p style={{fontSize:13,color:"var(--text2)",marginBottom:10}}>Adjusting stock for <strong style={{color:"var(--maroon2)"}}>{form.name}</strong></p>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"#fef5e7",color:"#a05c0a",borderRadius:"var(--rs)",padding:"7px 12px",fontSize:13,fontWeight:600,marginBottom:16,border:"1px solid #f5dca0"}}>
              Current stock: {form.currentStock} sarees
            </div>
            <div className="fg">
              <label className="fl">Sarees to Remove</label>
              <input className="fi" type="number" min="1" max={form.currentStock} autoFocus placeholder={`Max ${form.currentStock}`} value={form.reduceQty||""} onChange={e=>setForm(f=>({...f,reduceQty:e.target.value,error:""}))}/>
              {form.reduceQty&&parseInt(form.reduceQty)>0&&!form.error&&<p style={{fontSize:12,color:"var(--text3)",marginTop:6}}>New stock: <strong style={{color:"var(--text)"}}>{Math.max(0,form.currentStock-parseInt(form.reduceQty))} sarees</strong></p>}
              {form.error&&<p style={{fontSize:12,color:"#9b2020",marginTop:6}}>⚠ {form.error}</p>}
            </div>
            <div className="ma"><button className="btn btn-ghost" onClick={closeModal}>Cancel</button><button className="btn btn-amber" onClick={reduceStock}>Reduce Stock</button></div>
          </div>
        </div>
      )}
    </>
  );
}
