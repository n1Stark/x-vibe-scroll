// ==UserScript==
// @name         Vibe Scroll for X (Twitter) BETA + Download
// @namespace    https://github.com/n1Stark/x-vibe-scroll
// @version      1.4.10
// @description  Swipe through X (Twitter) algorithmic feed on Browser. Follow X’s recommendations or Tailor (BETA) your own feed with the "Algorithm manager". Use the controller, built to be clean and primed for utility or switch to X’s native controls at any time. Includes a video downloader. Works on Mobile.
// @author       n1Stark (based on x-scroll-mode by maiki74)
// @license      MIT
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAAa7UlEQVR4nCXY5VsTDNsG8H197+cWWPdGLRhsbKO7G0RKUZEUCRFJQVK6paUEkc4BCxhsY3SXCAKCpAIq2Ercz4f3uN/3P/h9uM7jPK4TEDu1+/zH15RfPy13juSXti13j+I/f87Y3E2YfpO3tX3/+CNudBfe+hot2EZN7OtMvWXMrKL4W7C815CAcYizGGYvgl0fgt8fl8ub0WmctK4YMI3rU/PppplUKJHjKZhgEtJPHuYuDXZEA80QkoZoKQtpsLMc+LYC1E8Hk+5D6uIYdx49SPicFvA9Muy7cw4gd+sw5+z3raPPpnsf/T+dpG8fBLGXbz2f8aqfTnuzabVzhJ75gJ//SFreU5zdd1xZVxxbwo+tywyskXirTM6SPmfWvGPMulxoGs9X9eMq32JRDUoocpFyEHdpsBMeaosCGsEl9RASxnjQNTnIbQLYSxEWpI1JdyeyWnQ5+4Gp27n3tzN8v92P+GJXtmDIBxQeHCf9/hV0+jXly2nM5KZT8ZRxnMg0fsCnaTrh8APlzQFy5Vhj/UBp5f2N5VWnuUW3+YV7w+OebULHgj6DcBbDo5Xi3KRwtV7B4jlVr1iJ9Fge4ikNdsGCbPBwM8gVLYSEqTTYmQj918FERenjctyInZVq/e/c83fyI+arwt9lBn7zifp1teLI6vkn50RA8tJu6elp5ubB3dZXRrEj9Ht9TP8Bs3hR3PSbm++P5efe6q7tWq+9s17d8p2bjZia9Hjeq/2ARblWSzYqomhlK6pmKDFTlZSTlMgxZFSALMgND3LEgCxRQGO0lJUs+CYFHsBARWtiUkzwxXcIXQVM0YpdzVFy9EJj/Gzrk3dp9796Pvp5NfnzrZh3PoELD7wADoVzrpULpgkjVPdOgn2NvE0Z0bH2ZsVY4uEHo+0jo833EQd7FmvbkdubMXMzN4q4tDutZMMCRVo8CRMoD/WUBbvJgm/JgFzxICcs2AYFNEUDLfAgJxLUh4YIU0cl6WOeWuOrfUjcfObglGH7l4Dkrcqose6sqfbkneT7J35hh14hbwPvLYR4jKbfEzcmAwjmxUSrMoJZkbxJvrx+JkEnVfVua/zsm7uHx9bvDuJ3th68exe4tpa4PO/XzNcM6iaZlSjR4mQhd/4VgGxxECsMxAwFNEJKmWBBV+Ugt0mQe3REpDoqxQhT6CjXFEAZKGSKxvS7TpxKvjyJWG5KEHbmTdYlvE8N3Av3337st/TYfSzLb7gxfaa/ZX14GkCgBBNVHsupxxGZjxVIQUSdVJfiobTD927be1FbW09m5oO3NnN3NpKnp5yfcmnurWS9XCL6Hg5kj4GYIIEGcElDpOS/wZGH3iGAfBQg91VQMZqodGt8lS+lP+9fSsdnm+fnvknHT0PnO9IHWaWTFY/eZfiuJHpOJroN5fqPNGe/GuzdHl+ZbviY5XkMIJGD5BSD5eXu4cEOBJwX/WZttHgx4fh9/MF+QPtI7MRc6vZG8vRYCFtol86m3m5RUHmCBzmjQEbwK8YYKTtZiCsB6kkE+5LB92nwCDV0gg46y0muMZ4mEOp2nNqUX97MOnsUtV8RPtWVL2ovn34WOpF0ZyTDR1waMtyWtzjQvy56M1n3Mc3jwFJtWFuZA1CQ95OGO2NAFhgpGyIj2jSuL3Xxde7BdiBr/GrWwCPBeMrsdJRwzPsFzyqZS3GuI8k/xIKtEBImMpDrRJg3CeyvBAtTQcdpYJM1MWnG2OJ75J5Wze4j69KLm6kXD2J/pIdu1sWMdFWIWssmioPHioIGq6OHOp7O8XtfcdfHqj+nuO/p0fnShEoy6eV1rQUAGmiGBOmhQcayCFeCyVObdEFQ97h3/YheRK9BJNe9WhDYMehZ3euc36sbyiYZ5cvCbyGljGUhN4hQXwVIsAoqXguboY3ONEDnu8o3l6j0bFmWXXglXT56/Dst5HNJ8HJ72mhPy1Bb2VhZ6NDLGFFHziSvY7FnbbLmR5bPgR6DjyU9Q5IKFci1rlqLxe6/AdArejBJbQzQkijjSzDNVwvo1n/Eo3u2yttW0Dw6TGO5VzN7bVJ5umE9ClefE2QD0SAzPMiRBLtLgYRoYFJ00TkmmKLr8k1Z9O5li8qze0/OkiJ+Fj08LQ/er4ue7Smd5g0Mdzwbro4abE0R91TOdE8Nlh2W3D8yVxfjFCsRtEKEQiFdsem65lyS3deBrEsA/IoxAqiHBdqQcD5EZgxBL4NgmE3UzyIY5spbllJcm2juLYquDSSjp/LSvmiQOQ5kT4LdpcEjdTE5lrhyN0J7LqN7ybziT+CTP5lh36vCj5ti9lri1rrSxroaRc39YlbZSGuysCN7vKdrpGa/Nfb3beMFGWoNRKUAqZqPUShiKjZZq4o9tFcKbv7iPPk/EBKkjwVZ44COJIyXIjGYRA4hUSNJKnFEjWSSTgZJNZEgdx8PdUBKGWOB1xRgAZroVBvpKm9SZzGTtWJZdhb45CIr4lfJ/S/NMe97s3b6c5f6ikVNvMGGMWFntYCVJe6uHGuZY6f+iHXZp9HbIbpFksZ5UJWnOHIxg9bIpDZo0lrt1YYDDDYDDDcAKElrqIQOBmyCAVpjpezxQGci4g4R5UXC+BBQHjLQGziwLRpkgpIyJ0C8NNHJ9rK1gQrd1aodby1LLnySLqKi/8mIviyPPG2L3xEXropLJrm13cUjwpr54a4OQWflWDeXX3jwIujsqs4EUrsc6F4u6VgEU3mKkM1By+QiZDPhMulY2RwFUhmN/JxEKAHIQz1wICekpBlSyggFNEGDzDFASyzICgO0QIPMsWBrWbArHRFuLl1yh9gWS+1pUW/dNi39YZ906ZH4T3DcZUrU75roQ372xmTlnLhc2NLVmrLGK341zRmc5HDHmpbaon7GXvtAY3RAblZCEuul3EqhanlwYg6ckI1QzIbTshHUbDg5HU5Ih8unwQhpAAXIQyVYOA0RQUOGK8IfUGCBFFggDR6ijoo3wec7ydXeI7fHKXU9Y7b3ab3cMH723Tr7t3Pi+f3Yy4zo33Wxn/qy1obKJvrLBrsquoqGa0KOunM2JjqmZ3vmebkfKrzOvI3Xceo10LgGRC0PFFwtpZeDYuTDKZkweg5QPReonQ/WfApVewpVyYWq5UN0iwA0WLQOPtcAV2CJL3eWb3AjtvmTOyMVWanU9meMpnb1l2KdilWj4vcWWd8dk//4xl0kRJ9Vxn7jZOwPlSyLK8d7qwQdZcLWtppHq/m3vrQk7IuqNgTPtquDvj+xPrNUm0DqVeJLWLi2XmghS8qrXFInF8rMBavkSJrmS92pAvrVAv1fSvnVAQMbQWGt0DQugAqL1sbnGGKLrsrU+Cj2PiB2Zig1VdIrRLpVywZ5H8xTvrsk/AmMuUyOviiP+dmTdjBYsiyuneyrH2U3DrLqxzht7DJxmutOvOXXqsDTjqTDxkenqU7fAw0/aDMG4PoVCjVs87FpCncQVtsLiW+SulUmaVUgdaMMEtcKrxGgu8ake6fkhPPk4SXV2TXb9R0ADRajjk7Tly40whRdk629q8BJojTyNEt2rVN+3Yu9SI2+qIr53ZV8MlS0MVI71ds2zOqZ6OkfaO4YaGkdqO+rjHgdZLpzV+9dxrU/lb4/nt78FWR85KazparMQ2iUE0u7gjc3Eg/3/TY2dIan8F2DiOpeaH4PrKwX3T2iMrFkt7Z1a2f/7vvDqK9fC89/1579BGhis7VxeQbSxcaYkluE5hzluleWmb9CH188iz5jJf0cKjiaqX493CTuYPGq+Z0lnMEm0Wjn4GDjcGPSYrT9lqPmsq36krfedpzFr3DTk5s6b+00FmlKPSiVKtj9Gq+lV0VHxymrp4lLX5M2TkK3du0XV/Qm5vUnF2yW1zy3dx+fnuSf/Xpx/ufl2e+Xv8+eff4BMJEuM8WXXZN5Ea1YLzbO+x76+KIm5g8/88ds5eFS3evRpsHWrpbcgbrk4bo0QWfBUFPmUFXEq3jHdzd1VrWZIzRav4HqhLvejrfejq3GoiZdRFRoQzOrofolchWs5P136eufggd/3nj5wyzvu0XOoVvDYeDQp9Dlz9GbR6mfvuYcfa76/KPs6Ef+3p/EpS+RI58Ad4itjxUbe3UKTu7GXpQ+Ou9N/zn//ONq09p04wSvvaOov/jhWMmDubKwycqIpXyf9Vi7HU/ddVO1aQWlXpwiC0dhqdMHHTRXzNVnSeROLLEOzXgB0XomaV0k96InbP1NwcH7+PmPftwfFvnfGHfn6XYsmkGFsl4pTa9E2aCEpl9E1c6jqKZRlBNICo9I5DBAtlL1a+P0PyFRl88jzgXZP1fqdl+1LA01j7O7GtKFWR5LGTc3M1zfJjm8Czfb8tZdv6qxoEoXSVN7sKo9WM0erHInlco3Vp+iUHowCg1oRi1Mq1LSslDSoQCe1aTXKwxfW8nb30mY/+DL/maW/Zlxe1hZPY8A90BLWiKlDJFAHZikOuSKCuSKKuSKGuRvNUCJcvmedeJFUtRlY9Tv2YrdpdYlcccUr7vrGT/LYyHUeD1Q781d3ZXbWss26rOqyiJZGgerwUYZdaNMO3FGLIxqJ16hnUjuxpGaUbQ6lOZLKeNSKY8yUMBzcHg1uqpTravXd24uZ3srauzDnZZvJtnfmfcW6eYNZLmHWJA1EqQl9R9F0F9M+BVdaaidDNgZEK9QP6yb/cMv6vJF9Pfll69HWFM89khHX02iIMbutbvWvIvGvLXalBZdLEvlYPTYUMd2kHeTlG+DlGstxKIRq9+BUWnDUFvQtCaUShNCq0bSuhT0sAacXAvLaURVsNA1rbocftjyUuabLX/usW3pT5WHmwyPSbojX1n3GUk6EAM0hUgwQX8xkZLGMmAXQCGtPEup8rVp8tmTR99nKheEPZNsAaeKVxY5GGn52kVj2lRlRIMhlqF0o/XZ4MBWaF4bpLAFmtUCftQg5fkCeK0WavESZlIHM34JMa0B2lUCvavA8S/gFa246malxg5tFsdJNBj3Zjlj9e2D/gOXmi868cdMz2m6VRtTr1JZrYCCf4AGmoCu0GBXdGTBroDnjIxS5ewSeummbeJ5Q8rqSNdwm7Ahqy8/aDjcYvma2riOyhCB3I1TYiNNeiBJnaiKesXaZoUXzbJVzdiSJmReAyK7EZZRD8uqh+fUIwsb8BXNpNpW9eZOG26f55D48dJc1sZK6tJahOhNIG//TtPhtbJT7ZgDhouArvKUKhOmiL2PBpqDr9DRQHMlWChgwuFBnUpqg2p2DbN470b81/7S8e7+F8n8TM+pAP15W9VRVYYIT+rEUbkYTS7ErRNe2Maob7Npbffq7wseFgUL+Q8HRf58wV2ewIsr8uCI7nAEHn1CD27f/bGxkNGhxMXZlLnJ9MXF2LGFsP6lQPbmzZd7ZtknjOtCKileBnQbD3SGS2nDrmjLQ+5YyrYAvrUmrtwNalVP7FRPbVDNPfBKOBS9ZJfzs++O3tWZMVMZolA5eCoXS+di1bgY/T6oUxckrhNT0k6pbddq7rTo6HLp6fHk8QJ7+x9wRAGdk3dqFx1KVuwKtq1yNq1z1m2frtkXvXUofedQumtfcmD99IPhk30Vr2lljRIZ8C2MlC1KyghyRU0G7KiJyQ5UegP4PVr0Z6JkLzGMoxfN1kru1crb907c5dc3ZffHOEzaq41QqTzcv8ni4w1EWP0BtAEXZsYG3egGBXZA4roh2WxocTeyulumrlOtse16T09I34Bn3aRJ6qay1zjDqY9h18282sNw4NKd+HTnfoZjL8O8mUZNl4XcRgMtUEAj8N8qeLCdAvS+vRwnhnkMuDzkXx6zLw57TuqTR21DuzQTRLrJ23ee7HNeNGYORF2dsFcbVqbxpJU5OG0B2oAPM+4D2fBALmygZzc4mA1JEoLTupCVfHjLALamVb2pw43DDuMK7J6u0G+LGToVdHISVTaKKhetTEqgU5JphDgSwh8PdEQDjRFATfAVBgZoJg/y0MRmXicMRTOPAHuTR5cn8/98H748Gfk9+XzV72GXVsyIQcJbh4SjlrKOwv54l7E7WmOWKiIN5T6KMleWycNq9qKM++G2/dBbfHBwPyS1H1k7iGjooTV1WrV3PhTwvetHtMIX6KYNVNloObC7NMgFB3TAA51kQK4yoJs4oD0aZAiRYEj9RYVL6MqBbyrBwgxlyl3kBx8xDgDBlqMLnUcXR3uXp6uXn9YudgcOC+IEppGD+nEb1o9PinMGX3IzfYaDjCZuqw9fUxWZMQfUaVwChYWjsXG6AoSlEPxQAHsukm3sMmvv9OPzQnoEVllLytf7GWpFZHiANOg6BmiJgRhhoYYYsCkWaIMGmsOk1KT+Rxl6RVsaYk8G+2tiM01l61wJw4nMYwBd4Zmn3gAnd+905fPZ+8Pzg6PzD8s/ReWv3EMG9GM3LKI/hsetsloqY0SP7cd9dUZdVIWWTL46jSNNasOp9qJMhOAgIaxaSG3uus5mR4n4fi0i05RXyrdEdKMXNPlYGdAtDMgcBdGW+osB+lsFCdLBQo2gkirg/6ihpczkIK7KiCgj2QpL6XZfylKh6gEAepeP16qxYLQU+q8ssg4/Lp58XDz+/nbn/C3/MDdWbBY5ZRp96BbxsaGkt6ov21ccaTPmqS22YfYxlbpwiiysvhDiJYRWDiq1dN/ksGPF/QGtfIfCGbWH88ouvUytUnmoFxZiBv5bHXZFH3ZFH/wfdYiECvA/yqC/VP8fxEA+NpWpc5EXRDD26tVXAYiq10jWW0SEmKJe628uaknaHKremWra2R7Z+bO39FNY9sYnZNAo6q1DxGly/Aa7uSlrIMt3MPra0B0doTa1R0aJhTEQQAMGUS8Exix2uLAvmNXrViWyypxj3p9RtmdRyQk4sA30b2082FYabI8FWcEl9IF/MYF/MRESBjJgJyo81FSm1pM8laR6wtaaBUh3rSI5m5iFPSxnHeXB0VdtfuI6+zxitSlxdaRu42Tl7flW3+fS+Bn7sFmrqC8Bj7425C1w2G1PB8qiB5LuiK7r8JWUWFiNXsSNQUSeSKezN5jf61vPvV46YpYyT/cdU7ZupchGoEGm/75+Ek54KRdpkAMWZIWQMERKGv57QxB/E5lqX8pChtoJT3sakHxwYrNxhJs5UN441F57j61YlDVuctLsjnOYy3Cfa0hcXhe8/b238Ge86iAqdMoq/O31yD8pj0/7yl8L+aMdYl6VODdIZKvFlVfuxpgIYUFiQo3AlcO718RzLhoyTpyh+wwrWzVT5B+hgeY4oJ08yIMI8pEF3pYBOcuAHWTAzgqQACPpSl/KfLraabP6MuBG1VYwfzds55P6+nudrUOPg0PNqV3EfQGN8eKGGi9Afyj19vRA+crH5bXzHf7P1tR3fsFLdhGf/CN/lcScjlRvz/StjQonukS5D4UGamxpjV7UNTH8iVizvd+HxXWr6LdIGWPeG6ZZNyuR47EgWyzQlgINYKCiqPAQMsSfDPFXQceZSFd7kicS1D5lqxwBlDz4NHeOcfzkw8E97/2PNvsfn3w79d79IF2xhDFu0lCsukpv8zXoLw+bXeK8+bE9d75Y+7300ZZ3yBvHkOPQ4Iv6xJ/Tzz+vdx2t987yBDHe/TQmG2skhHkP4crFtuzee61cx3yhxoNhqlUTjZKEBztigJYK0HuauCRNbIY6Jlkbn2WMq3GS43mRJ8LomwCm/yjZtJSgmUSxe26XM/No/dj76FPWp8OE3V3NwS24R7+ccoUmpcKW3hztOMTKW9ieeH2+JzgT5n57GrbtGbx9K/hPavg/zQkXo4Xn641f3/YIGwaczbkymn0IBzE0dUS5Q+DF4bpV9mkFi2mmtVRCrDTIBSVlSoC4a2LT9DBFhvgKQ1yFGfaFi3yfJ3kUoBGxrODcQdRKpyg+JNLC1TzaHgxsPf58mrp7ED3x2vn1LipxCq3dKE8q0KJUeOhxCoMmhdWLXzZmL9dbzrlpP4ojd3yDDv1DznLCL2ojL3mpF/OVH+bZGSH9FBUOynIQGj0q0zLkwuG5VfapePHpmkUKyCBpsDMKaCwDcmEiHxtgim3wTY6yPe5kcZDSMoBi36xgU0s2KSWqxBGkvfAwZ7Ju6o1ns5mfvqRtHgSw5v1X38lWL6Ot2GjFUgVigS2zOf76SEXk9MrA4tl70eVK7eVQ/s+a+KPQhycRwWcFD89rw//pz/y10txVNqCp3oM2EkAjRvGtI64c3tVsAc2mSZkYJwf2woOvIaQMcEB7RViQPrbASa7rHmUqXu09gCDjQ5TzIxICyeQHipQQefQtlISFtJyPSWRv2vr7lOVt17LxkIV1au8G0nUAxaiRJjw1or54aCF64jrGLpr7sjlzedz33/esy5Xas46072mhZ1nBfypD/uGknC3XjrQNGGr2oPX50Mdj8p1DXiyeTvAATe+ZIjbk3yUZYoeQ+r9pCuKjg8m+RexLVN0DwCTV4ZLaCAl9hIQRWtIcC7RBSVjCrxhg4NfU3OqiRt5Git/YZAyHTqxoTGzD/YdRavUYQr4O5fk9fdFdHX5R8Pj2xNKv9+N/Por/HPVfbHdcCPPOXz46r4+86M8832wRNgq1VbrRhv2wnAltjuB2JV/ZjUs1qlSUjZQGuWAhFjBJHSzIhgjxNsKVRtHXAErwMBnQTbSUOVxSGyqhDpfUQkjqwSV0kVL6aLC58tVS3/Zlr8ZF03hx6MgrnfkdWMwUSqsZQyjQplTdYPZco7fE3hDNdi2dvFk+WZs92Zj4sTd0ttdzufj8Yrz4v6u133e55XFCRaV25FURumH8NptnkSxi+gmpzp0Uciwe7ICBGEH+1saD7GnwsLsKwwBbeZ41iWUkW6OGylKABuOBTghJQ6iEOkxSDQHSQIFNFC0LXcpmrTMmdMP6QkeWdF/twnIXkcYsDKFQS6HSmlZvptQYYjvAeza7Nfrm/ezawfzi0euJbzuDfw57z485vz/ylkUiV32eNK0DHj2uyRV6v+RezRJZJgsYd3rIsmFYsBVMUhMhYSIHdnMktAGuEwZsiF16uEp11FMVZKYyPJECCSdAPdFSVv82IlANA7GgWD8zTx6ne3XohrDDJ5Y1Xu3Cq1cRtlwsqUSLUmWo+MKI1hBgxq+JG++rnJjumt0ae7U7M/1heeTzW+GnjYG1keFHzgKGUhvSViDTMebH5bk963Qt7jZLGKBavZSF3kaC9KB/60qDnMyly/8XB1eZp715dRcAAAAASUVORK5CYII=
// @homepageURL  https://github.com/n1Stark/x-vibe-scroll
// @updateURL    https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.4.10.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.4.10.user.js
// @match        https://x.com/*
// @grant        none
// @run-at       document-start
// @sandbox      raw
// @inject-into  page
// ==/UserScript==

// X Vibe Scroll. Runs in the page world at document start: reads X's state
// and sets its feature switches before X boots.
(function xvs(managedDownload, runtimeHint) {
  'use strict';

  managedDownload = managedDownload === true;
  // Which runtime loaded us (Help → Debug log): the extension marks itself; a
  // script manager provides GM_info; otherwise it's unknown.
  if (typeof runtimeHint !== 'string') runtimeHint = typeof GM_info === 'object' && GM_info ? `userscript:${String(GM_info.scriptHandler ?? '')}` : '';

  // The manager clears script-owned storage on uninstall; X retains site storage.
  if (typeof GM_getValue === 'function' && typeof GM_setValue === 'function') {
    try {
      if (!GM_getValue('onboardingInitialized', false)) {
        localStorage.removeItem('x-vibe-scroll:onboarding');
        GM_setValue('onboardingInitialized', true);
      }
    } catch { /* site storage or manager storage unavailable */ }
  }

  // In a script-manager sandbox (Firefox), re-run this function in the page.
  // x.com's CSP runs inline scripts only with its nonce. On a hard refresh the
  // script manager can rewrite that header; on a normal reload X's service
  // worker serves the page, the header stays, and a script without the nonce
  // is blocked. So the element carries the nonce of X's own scripts: wait for
  // the first one (the parser runs observers before it runs that script).
  const pageWindow = window.wrappedJSObject ?? (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);
  if (pageWindow !== window) {
    let mo;
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      mo?.disconnect();
      const s = document.createElement('script');
      s.nonce = document.querySelector('script[nonce]')?.nonce ?? '';
      s.textContent = `(${xvs})(${managedDownload}, ${JSON.stringify(runtimeHint)});`;
      (document.head || document.documentElement || document).appendChild(s);
      s.remove();
      if (!pageWindow.__xvsRan && typeof GM_addElement === 'function') {
        try { GM_addElement('script', { textContent: s.textContent })?.remove(); } catch { /* continue with the injection diagnostic */ }
      }
      if (!pageWindow.__xvsRan) console.warn('[X Scroll Mode] Page injection did not initialize.');
    };
    if (document.querySelector('script[nonce]') || (document.documentElement && typeof GM_addElement === 'function')) run();
    else {
      mo = new MutationObserver(() => {
        if (document.querySelector('script[nonce]') || (document.documentElement && typeof GM_addElement === 'function')) run();
      });
      mo.observe(document, { childList: true, subtree: true });
      document.addEventListener('DOMContentLoaded', run, { once: true });
    }
    return;
  }
  // One copy per page: the first to start runs (the extension usually beats the userscript).
  // A later copy stays off and leaves a note, so the running one can say two are installed.
  if (window.__xvsRan) {
    window.__xvsOthers = (window.__xvsOthers ?? 0) + 1;
    console.warn('[X Scroll Mode] Another copy is already running on this page; this one stays off.');
    return;
  }
  window.__xvsRan = true;
  const nativeDownloads = window.__xvsNativeDownloads === true;
  if (nativeDownloads) delete window.__xvsNativeDownloads;
  // <diag> Diagnostic recorder (docs/DIAGNOSTICS.md). Structured events with
  // allowlisted fields, kept in this tab's memory only: Help → Debug log shows,
  // copies or saves them when you ask; nothing is stored or sent. Every output
  // (memory, console, Help, text and JSON) reads the same sanitized records.
  const DIAG_SCHEMA = 1;
  const DIAG_LIMITS = {
    standard: { events: 1000, bytes: 512 * 1024 },
    detailed: { events: 5000, bytes: 2 * 1024 * 1024, ms: 5 * 60 * 1000 },
    eventBytes: 2048, // one record, serialized
    keep: { events: 100, bytes: 64 * 1024 }, // warnings and errors pushed out of the buffer
    ops: 64, // open operations
    opLog: 100, // finished operations kept for the report
    agg: 128, // repeat-aggregation slots
    aggMs: 3000, // equal events this close together become one with a count
    str: 40,
  };
  const DIAG_LEVELS = ['debug', 'info', 'warn', 'error'];
  // Field types: b boolean, i integer, n number (3 decimals), ms duration,
  // tok code-made token, err normalized error, or a
  // list of allowed values. Anything else is dropped and counted.
  const DIAG_SRC = ['recovery', 'key', 'click', 'wheel', 'drag', 'auto-scroll', 'repeat', 'hidden-creator', 'download', 'menu', 'tick', 'load', 'other'];
  const DIAG_FEED = ['related', 'creator', 'tailored'];
  const DIAG_OPS = ['nav.step', 'feed.switch', 'feed.open', 'viewer.close', 'action.like', 'action.bookmark', 'action.repost',
    'taste.super_like', 'taste.less', 'taste.profile_apply', 'taste.profile_save', 'taste.profile_revert', 'taste.profile_edit',
    'taste.branch_on', 'taste.branch_off', 'taste.branch_save', 'taste.reset_session', 'taste.clear', 'discovery.search', 'discovery.well', 'recovery.retry', 'recovery.reseek', 'recovery.quality', 'viewer.fullscreen', 'feed.continue'];
  const DIAG_OUTCOMES = ['succeeded', 'failed', 'canceled', 'timeout', 'blocked'];
  const DIAG_REASONS = ['confirmed', 'noop', 'superseded', 'left', 'teardown', 'evicted', 'cleared', 'handoff', 'no_feed', 'no_clip', 'no_button',
    'prepare', 'busy', 'storage', 'limit', 'name', 'missing', 'signed_out', 'meta', 'http', 'graphql', 'schema', 'stale_meta', 'deadline', 'aborted', 'dropped', 'error', 'pressed', 'other'];
  const DIAG_PROBLEMS = ['tailored_fallback', 'state_missing', 'switch_missing', 'viewer_bounced', 'post_missing', 'clip_unknown', 'feed_missing',
    'scroll_broken', 'drawer_missing', 'action_button_missing', 'layout_unknown', 'layout_partial', 'tailored_unready', 'other'];
  const DIAG_WARNINGS = ['late_start', 'late_switch', 'late_prepare', 'quality_patch', 'quality_apply', 'player_lookup', 'reopen_feed',
    'pager_failed', 'switch_restore', 'rebuilt_switch', 'other'];
  const DIAG_MEDIA = ['loadstart', 'loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough', 'play', 'playing', 'pause', 'waiting', 'stalled',
    'suspend', 'seeking', 'seeked', 'emptied', 'abort', 'ended', 'error', 'ratechange'];
  const DIAG_STAGES = ['source', 'metadata', 'data', 'playing', 'progress'];
  const DIAG_STORE = ['settings', 'tailored', 'session', 'profiles', 'branch', 'gate', 'onboarding'];
  const DIAG_CATEGORY = ['post', 'tag', 'branch', 'long', 'community', 'auto', 'top', 'suggestion', 'other', 'similar', 'detail'];
  const opFields = { kind: DIAG_OPS, back: 'i', forward: 'i', source: DIAG_SRC, outcome: DIAG_OUTCOMES, reason: DIAG_REASONS, ms: 'ms', dir: 'i', from: DIAG_FEED, to: DIAG_FEED,
    via: ['pager', 'scroll', 'url'], on: 'b', undo: 'b', again: 'b', topic: 'b', origin: ['preset', 'own', 'branch'], category: DIAG_CATEGORY,
    page: ['first', 'next'], words: 'i', status: 'i', found: 'i', fresh: 'i', pool: 'i', queued: 'i', trigger: ['start_timeout', 'no_progress'],
    attempt: 'i', limit: 'i', err: 'err' };
  const mediaState = { ready: 'i', net: 'i', paused: 'b', t: 'n', dur: 'n', aheadMs: 'ms', visible: 'b', userPaused: 'b', ms: 'ms' };
  // name: [level, area, fields, flags]; flags: a = aggregate repeats, d = detailed recording only
  const DIAG_EVENTS = {
    'diag.recording': ['info', 'diag', { mode: ['standard', 'detailed'], change: ['start', 'stop', 'expired'] }],
    'diag.mark': ['info', 'diag', { n: 'i' }],
    'diag.cleared': ['info', 'diag', {}],
    'lifecycle.init': ['info', 'lifecycle', { late: 'b', sw: 'b', ready: ['loading', 'interactive', 'complete'], runtime: ['userscript', 'extension', 'unknown'] }],
    'lifecycle.mount': ['info', 'lifecycle', {}],
    'lifecycle.power': ['info', 'lifecycle', { on: 'b' }],
    'lifecycle.route': ['debug', 'lifecycle', { page: ['viewer', 'post', 'home', 'search', 'other'] }],
    'lifecycle.visibility': ['info', 'lifecycle', { visible: 'b' }, 'a'],
    'lifecycle.pagehide': ['info', 'lifecycle', { persisted: 'b' }],
    'lifecycle.tick_error': ['error', 'lifecycle', { err: 'err' }],
    'app.warning': ['warn', 'app', { code: DIAG_WARNINGS, err: 'err' }, 'a'],
    'ui.problem': ['warn', 'ui', { code: DIAG_PROBLEMS, err: 'err' }, 'a'],
    'action.received': ['info', 'controls', { action: 'tok', source: DIAG_SRC }, 'a'],
    'action.blocked': ['info', 'controls', { action: 'tok', reason: ['onboarding', 'busy', 'off', 'other'] }, 'a'],
    'controls.end_action': ['info', 'controls', { action: ['loop', 'auto'], changed: 'b' }],
    'op.start': ['info', 'op', opFields],
    'op.end': ['info', 'op', opFields],
    'op.late': ['debug', 'op', { kind: DIAG_OPS, outcome: DIAG_OUTCOMES }, 'a'],
    'viewer.enter': ['info', 'viewer', { mode: DIAG_FEED, off: 'b' }],
    'viewer.exit': ['info', 'viewer', { ms: 'ms' }],
    'viewer.layout': ['info', 'viewer', { layout: ['classic', 'rebuilt', 'unknown'] }],
    'viewer.feed_missing': ['warn', 'viewer', { ms: 'ms' }],
    'viewer.feed_found': ['info', 'viewer', { ms: 'ms' }],
    'viewer.clip': ['info', 'viewer', { pos: 'i', ms: 'ms' }],
    'nav.position': ['info', 'viewer', { from: 'i', requested: 'i', actual: 'i', postChanged: 'b', mediaChanged: 'b', recovery: 'b' }],
    'viewer.media_binding': ['info', 'viewer', { alignment: ['unknown', 'match', 'different'], videos: 'i', mediaIndex: 'i' }],
    'viewer.comments': ['info', 'viewer', { alignment: ['closed', 'unknown', 'match', 'different'] }],
    'viewer.no_media': ['warn', 'viewer', { ms: 'ms' }],
    'playback.attach': ['info', 'playback', { stream: ['mse', 'file', 'none'], twins: 'i', loop: 'b', ...mediaState }],
    'playback.detached': ['info', 'playback', {}],
    'playback.stage': ['info', 'playback', { stage: DIAG_STAGES, ms: 'ms' }],
    'playback.media': ['debug', 'playback', { type: DIAG_MEDIA, ...mediaState }, 'ad'],
    'playback.waiting': ['info', 'playback', mediaState, 'a'],
    'playback.stalled': ['info', 'playback', mediaState, 'a'],
    'playback.error': ['error', 'playback', { code: 'i', ...mediaState }],
    'playback.paused': ['info', 'playback', { userPaused: 'b', t: 'n' }, 'a'],
    'playback.play_rejected': ['warn', 'playback', { err: 'err' }, 'a'],
    'playback.start_timeout': ['warn', 'playback', mediaState],
    'playback.no_progress': ['warn', 'playback', mediaState],
    'playback.progress_resumed': ['info', 'playback', { ms: 'ms' }],
    'playback.abandoned': ['info', 'playback', { stage: ['none', ...DIAG_STAGES], ms: 'ms' }],
    'playback.hidden': ['warn', 'playback', { by: 'tok', guard: 'b', stealth: 'b' }],
    'recovery.limit_reached': ['info', 'recovery', { attempt: 'i', limit: 'i' }],
    'playback.quality': ['info', 'playback', { from: 'i', to: 'i', started: 'b' }, 'a'],
    'playback.player_found': ['info', 'playback', {}],
    'playback.seek': ['info', 'playback', { delta: 'n', t: 'n', dur: 'n' }, 'a'],
    'playback.tick': ['debug', 'playback', mediaState, 'ad'],
    'playback.near_end': ['debug', 'playback', { t: 'n', dur: 'n', loop: 'b', paused: 'b' }],
    'playback.restart': ['info', 'playback', { from: 'n', to: 'n', how: 'tok', loop: 'b' }, 'a'],
    'playback.clip_end': ['info', 'playback', { action: ['auto-scroll', 'loop'], how: 'tok' }],
    'playback.clip_end_ignored': ['debug', 'playback', { how: 'tok', why: ['off', 'onboarding', 'not on screen'] }, 'a'],
    'playback.scrolled_back': ['info', 'playback', { up: 'i' }],
    'feed.repeats': ['info', 'feed', { dropped: 'i', later: 'i' }, 'a'],
    'feed.reposts': ['info', 'feed', { swapped: 'i', dropped: 'i' }, 'a'],
    'feed.repeat_skipped': ['info', 'feed', { n: 'i' }],
    'feed.repeat_filter_failed': ['warn', 'feed', { err: 'err' }, 'a'],
    'tailored.compose': ['info', 'tailored', { fromX: 'i', fromCache: 'i', pool: 'i', indexed: 'i', evaluated: 'i', servable: 'i', shown: 'i', liked: 'i', repeatMedia: 'i', notOwn: 'i',
      lengthOut: 'i', closeInPool: 'i', closeServed: 'i', slots: 'i', xPicks: 'i', ranked: 'i', replayed: 'i', explicit: 'i', passive: 'i', own: 'b', ms: 'n' }],
    'tailored.page_skipped': ['debug', 'tailored', { viewer: 'b', mode: DIAG_FEED, off: 'b' }, 'a'],
    'tailored.fallback': ['warn', 'tailored', { err: 'err' }],
    'taste.branch_progress': ['info', 'taste', { count: 'i' }],
    'taste.branch_preview': ['debug', 'taste', { another: 'b' }, 'a'],
    'discovery.backoff': ['warn', 'discovery', { status: 'i', waitMs: 'ms' }],
    'storage.write_failed': ['warn', 'storage', { key: DIAG_STORE, err: 'err' }, 'a'],
    'storage.migrated': ['info', 'storage', { key: DIAG_STORE, from: 'i', to: 'i' }],
  };
  // Defense in depth for error text: links, handles, tags, e-mail, long numbers, quoted text.
  // <debug-scrub>
  function debugScrub(v, max = 300) {
    return String(v ?? '')
      .replace(/\b[a-z][\w+.-]*:\/\/[^\s)'"<>]*/gi, (u) => (u.match(/:\d+:\d+$/) ? `<file>${u.match(/:\d+:\d+$/)[0]}` : '<url>')) // a stack keeps its line numbers
      .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '<email>')
      .replace(/@\w{1,15}/g, '@<user>')
      .replace(/#[^\s#]+/gu, '#<tag>')
      .replace(/\/\w{1,15}\/status\//g, '/<user>/status/')
      .replace(/\d{5,}/g, '<id>')
      .replace(/(["'`“‘])[^"'`”’]{0,200}(["'`”’])/g, '<text>')
      .replace(/\b(bearer|basic)\s+\S+/gi, '$1 <secret>')
      .replace(/\b([\w-]*(?:token|ct0|cookie|session|auth|key|csrf)[\w-]*)\s*[=:]\s*[^\s;,&]+/gi, '$1=<secret>')
      .replace(/\b[A-Za-z0-9+/_-]{24,}={0,2}/g, '<secret>')
      .replace(/(?:[A-Za-z]:)?(?:[\\/][\w .-]+){2,}[\\/]?/g, (m) => (m.startsWith('/<user>') ? m : '<path>'))
      .slice(0, max);
  }
  // </debug-scrub>
  // An error as { name, msg, at }: a short scrubbed message and up to three
  // line:column frames, with function names only when they are plain identifiers.
  function diagError(e) {
    if (e == null) return undefined;
    const name = typeof e?.name === 'string' && /^[A-Za-z]{1,40}$/.test(e.name) ? e.name : typeof e === 'string' ? 'Message' : 'Error';
    const msg = debugScrub(typeof e === 'string' ? e : e?.message ?? '', 160);
    const at = typeof e?.stack === 'string'
      ? e.stack.split('\n').map((l) => {
        const pos = l.match(/:(\d+):(\d+)\)?\s*$/);
        if (!pos) return '';
        const fn = (l.match(/^\s*(?:at\s+)?([A-Za-z_$][\w$.]{0,40})[\s@(]/) ?? [])[1];
        return `${fn && fn !== 'at' ? `${fn} ` : ''}${pos[1]}:${pos[2]}`;
      }).filter(Boolean).slice(0, 3).join(' < ')
      : '';
    return { name, ...(msg && { msg }), ...(at && { at }) };
  }
  function diagValue(type, v) {
    if (Array.isArray(type)) return type.includes(v) ? v : undefined;
    switch (type) {
      case 'b': return typeof v === 'boolean' ? v : undefined;
      case 'i': return Number.isFinite(v) ? Math.max(-1e9, Math.min(1e9, Math.round(v))) : undefined;
      case 'n': return Number.isFinite(v) ? Math.max(-1e9, Math.min(1e9, Math.round(v * 1000) / 1000)) : undefined;
      case 'ms': return Number.isFinite(v) ? Math.max(0, Math.min(1e9, Math.round(v))) : undefined;
      case 'tok': return typeof v === 'string' && /^[A-Za-z][\w#.-]{0,39}$/.test(v) && !/\d{3,}/.test(v) ? v : undefined;
      case 'err': return v == null ? undefined : diagError(v);
      default: return undefined;
    }
  }
  // Allowlisted fields only. Returns [clean data, number of fields dropped].
  function diagClean(fields, data) {
    if (data == null || typeof data !== 'object' || Array.isArray(data)) return [{}, data == null ? 0 : 1];
    const out = {};
    let dropped = 0;
    for (const k of Object.keys(data).slice(0, 40)) {
      if (data[k] === undefined) continue;
      const v = Object.hasOwn(fields, k) ? diagValue(fields[k], data[k]) : undefined;
      if (v === undefined) dropped++;
      else out[k] = v;
    }
    return [out, dropped];
  }
  // Local date and time of a recorder time (ms since the page's recorder started).
  function diagStamp(start, at) {
    const d = new Date(start + at);
    const p = (n, w = 2) => String(n).padStart(w, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
  }
  function diagLine(r, start) {
    const refs = [r.viewer, r.clip, r.operation].filter(Boolean).join(' ');
    return `#${r.seq} ${diagStamp(start, r.elapsedMs)} ${r.level.toUpperCase()} ${r.event}${refs ? ` [${refs}]` : ''}${r.data ? ` ${JSON.stringify(r.data)}` : ''}`
      + `${r.count > 1 ? ` ×${r.count} (last ${diagStamp(start, r.lastMs).slice(11)})` : ''}${r.truncated ? ' (data truncated)' : ''}`;
  }
  function createDiag({ now, out = () => {}, onExpire = () => {}, timers = { set: (fn, ms) => setTimeout(fn, ms), clear: (h) => clearTimeout(h) } } = {}) {
    const t0 = now();
    const start = Date.now(); // wall clock at t0, for date/time stamps
    const ms = () => Math.max(0, Math.round(now() - t0));
    const c = () => ({ recorded: 0, aggregated: 0, rejectedEvents: 0, rejectedFields: 0, truncated: 0, belowMode: 0, late: 0, internal: 0,
      evicted: { debug: 0, info: 0, warn: 0, error: 0 }, keptDropped: 0 });
    const s = {
      mode: 'standard', lim: DIAG_LIMITS.standard, buf: [], head: 0, bytes: 0, kept: [], keptBytes: 0, seq: 0, counters: c(), rejectedNames: new Map(),
      agg: new Map(), open: new Map(), byKey: new Map(), opLog: [], opSeq: 0, clips: new WeakMap(), clipSeq: 0, viewerSeq: 0, viewer: null, clip: null,
      marks: 0, detail: null, capture: null, expire: null, busy: false, clearedAt: 0,
    };
    const live = () => s.buf.length - s.head;
    function evict() {
      while (live() > s.lim.events || s.bytes > s.lim.bytes) {
        const r = s.buf[s.head];
        s.buf[s.head++] = undefined;
        s.bytes -= r._b;
        if (s.capture && r.seq >= s.capture.fromSeq && r.seq <= s.capture.toSeq) continue; // still in the capture
        if (r.level === 'warn' || r.level === 'error') {
          s.kept.push(r);
          s.keptBytes += r._b;
          while (s.kept.length > DIAG_LIMITS.keep.events || s.keptBytes > DIAG_LIMITS.keep.bytes) {
            const k = s.kept.shift();
            s.keptBytes -= k._b;
            s.counters.evicted[k.level]++;
            s.counters.keptDropped++;
          }
        } else s.counters.evicted[r.level]++;
      }
      if (s.head > 1024 && s.head * 2 > s.buf.length) { s.buf = s.buf.slice(s.head); s.head = 0; }
    }
    // Record one event. Never throws into the caller.
    function ev(name, data, o = {}) {
      if (s.busy) return null; // no recursion
      s.busy = true;
      try {
        const spec = Object.hasOwn(DIAG_EVENTS, name) ? DIAG_EVENTS[name] : null;
        if (!spec) {
          s.counters.rejectedEvents++;
          const key = typeof name === 'string' && /^[a-z_.]{1,40}$/.test(name) ? name : '(invalid)';
          if (s.rejectedNames.size < 16 || s.rejectedNames.has(key)) s.rejectedNames.set(key, (s.rejectedNames.get(key) ?? 0) + 1);
          return null;
        }
        const [level, area, fields, flags = ''] = spec;
        if (flags.includes('d') && s.mode !== 'detailed') { s.counters.belowMode++; return null; }
        const [clean, dropped] = diagClean(fields, data);
        s.counters.rejectedFields += dropped;
        const at = ms();
        const viewer = o.viewer === undefined ? s.viewer : o.viewer;
        const clip = o.clip === undefined ? s.clip : o.clip;
        const operation = o.op ?? null;
        const lv = DIAG_LEVELS.includes(o.level) ? o.level : level;
        const hasData = Object.keys(clean).length > 0;
        let sig = null;
        if (flags.includes('a')) {
          sig = `${name}|${lv}|${viewer}|${clip}|${operation}|${hasData ? JSON.stringify(clean) : ''}`;
          const prev = s.agg.get(sig);
          if (prev && at - prev.last <= DIAG_LIMITS.aggMs && live() && prev.r.seq >= s.buf[s.head].seq) {
            prev.r.count = (prev.r.count ?? 1) + 1;
            prev.r.lastMs = prev.last = at;
            s.counters.aggregated++;
            return prev.r;
          }
        }
        const r = { seq: ++s.seq, elapsedMs: at, level: lv, area, event: name };
        if (viewer) r.viewer = viewer;
        if (clip) r.clip = clip;
        if (operation) r.operation = operation;
        if (hasData) r.data = clean;
        let b = JSON.stringify(r).length + (sig ? 48 : 0);
        if (b > DIAG_LIMITS.eventBytes) { delete r.data; r.truncated = true; s.counters.truncated++; b = JSON.stringify(r).length; }
        Object.defineProperty(r, '_b', { value: b }); // not enumerable: never exported
        if (sig) {
          s.agg.delete(sig);
          s.agg.set(sig, { r, last: at });
          if (s.agg.size > DIAG_LIMITS.agg) for (const [k, x] of s.agg) if (at - x.last > DIAG_LIMITS.aggMs) s.agg.delete(k);
          while (s.agg.size > DIAG_LIMITS.agg) s.agg.delete(s.agg.keys().next().value);
        }
        s.buf.push(r);
        s.bytes += b;
        s.counters.recorded++;
        evict();
        try { out(r, diagLine(r, start)); } catch { s.counters.internal++; }
        return r;
      } catch {
        s.counters.internal++;
        return null;
      } finally { s.busy = false; }
    }
    // ----- operations: one start, exactly one end -----
    function op(kind, data = {}, { key = null, timeoutMs = 0 } = {}) {
      const h = { ref: `op${++s.opSeq}`, kind, key, t0: now(), done: false, timer: null, poll: null, source: undefined, clip: s.clip, viewer: s.viewer, startSeq: 0 };
      try {
        if (key) {
          const prev = s.byKey.get(key);
          if (prev && !prev.done) end(prev, 'canceled', { reason: 'superseded' });
          s.byKey.set(key, h);
        }
        s.open.set(h.ref, h);
        if (s.open.size > DIAG_LIMITS.ops) end(s.open.values().next().value, 'canceled', { reason: 'evicted' });
        const st = ev('op.start', { kind, ...data }, { op: h.ref });
        h.startSeq = st?.seq ?? 0;
        h.source = st?.data?.source;
        if (timeoutMs > 0) h.timer = timers.set(() => end(h, 'timeout'), timeoutMs);
      } catch { s.counters.internal++; }
      h.end = (outcome, d) => end(h, outcome, d);
      // Poll check() every `every` ms until it holds (succeeded) or the deadline passes (timeout = not confirmed).
      h.confirm = (check, deadlineMs, every = 100, onOk) => {
        const until = now() + deadlineMs;
        const tick = () => {
          h.poll = null;
          if (h.done) return;
          let ok = false;
          try { ok = check(); } catch (e) { end(h, 'failed', { reason: 'error', err: e }); return; }
          if (h.done) return; // the check ended it
          if (ok) { try { onOk?.(); } catch { /* the outcome stands */ } end(h, 'succeeded', { reason: 'confirmed', ...(typeof ok === 'object' ? ok : {}) }); }
          else if (now() >= until) end(h, 'timeout');
          else try { h.poll = timers.set(tick, every); } catch { s.counters.internal++; }
        };
        try { h.poll = timers.set(tick, every); } catch { s.counters.internal++; }
        return h;
      };
      return h;
    }
    function end(h, outcome, d = {}) {
      try {
        if (!h) return false;
        if (h.done) { s.counters.late++; ev('op.late', { kind: h.kind, outcome }, { op: h.ref }); return false; }
        h.done = true;
        if (h.timer) timers.clear(h.timer);
        if (h.poll) timers.clear(h.poll);
        s.open.delete(h.ref);
        if (h.key && s.byKey.get(h.key) === h) s.byKey.delete(h.key);
        const took = Math.max(0, now() - h.t0);
        const level = outcome === 'failed' || outcome === 'timeout' ? 'warn' : 'info';
        const r = ev('op.end', { kind: h.kind, outcome, ms: took, ...d }, { op: h.ref, level });
        const clean = r?.data ?? {}; // the log keeps the allowlisted values only
        s.opLog.push({ operation: h.ref, kind: clean.kind ?? 'unknown', ...(h.source && { source: h.source }), outcome: clean.outcome ?? 'unknown', ...(clean.reason && { reason: clean.reason }), ms: Math.round(took),
          startSeq: h.startSeq, endSeq: r?.seq ?? 0, ...(h.viewer && { viewer: h.viewer }), ...(h.clip && { clipFrom: h.clip }), ...(s.clip && { clipTo: s.clip }) });
        if (s.opLog.length > DIAG_LIMITS.opLog) s.opLog.shift();
        return true;
      } catch { s.counters.internal++; return false; }
    }
    function cancelAll(reason = 'teardown', quiet = false) {
      for (const h of [...s.open.values()]) {
        if (quiet) { h.done = true; if (h.timer) timers.clear(h.timer); if (h.poll) timers.clear(h.poll); } else end(h, 'canceled', { reason });
      }
      s.open.clear();
      s.byKey.clear();
    }
    // ----- temporary references: counters per page, never X ids or anything derived from them -----
    // A clip is the video element on screen (held weakly, so no element is kept alive).
    function clipRef(media, fresh = false) {
      if (!media || typeof media !== 'object') { s.clip = null; return null; }
      let ref = s.clips.get(media);
      if (!ref || fresh) s.clips.set(media, (ref = `c${++s.clipSeq}`));
      s.clip = ref;
      return ref;
    }
    function viewerStart() { s.viewer = `v${++s.viewerSeq}`; s.clip = null; return s.viewer; }
    function viewerEnd() { s.viewer = null; s.clip = null; }
    // ----- recording modes -----
    function startDetailed() {
      if (s.mode === 'detailed') return false;
      if (s.expire) timers.clear(s.expire);
      s.mode = 'detailed';
      s.lim = DIAG_LIMITS.detailed;
      s.capture = null; // a new recording replaces the last one
      s.detail = { fromSeq: s.seq + 1, startMs: ms() };
      ev('diag.recording', { mode: 'detailed', change: 'start' });
      try { s.expire = timers.set(() => { stopDetailed(true); try { onExpire(); } catch { s.counters.internal++; } }, DIAG_LIMITS.detailed.ms); } catch { s.counters.internal++; }
      return true;
    }
    function stopDetailed(expired = false) {
      if (s.mode !== 'detailed') return false;
      if (s.expire) timers.clear(s.expire);
      s.expire = null;
      ev('diag.recording', { mode: 'standard', change: expired ? 'expired' : 'stop' });
      const events = s.buf.slice(s.head).filter((r) => r.seq >= s.detail.fromSeq);
      s.capture = { fromSeq: s.detail.fromSeq, toSeq: s.seq, startMs: s.detail.startMs, endMs: ms(), ended: expired ? 'expired' : 'stopped', events,
        bytes: events.reduce((n, r) => n + r._b, 0) };
      s.detail = null;
      s.mode = 'standard';
      s.lim = DIAG_LIMITS.standard;
      evict(); // the capture keeps what standard recording no longer holds
      return true;
    }
    function mark() { s.marks++; return ev('diag.mark', { n: s.marks }); }
    // Clear: every captured event and all correlation state; settings untouched.
    function clear() {
      cancelAll('cleared', true);
      Object.assign(s, { buf: [], head: 0, bytes: 0, kept: [], keptBytes: 0, counters: c(), opLog: [], capture: null, marks: 0, clearedAt: ms() });
      s.agg.clear();
      s.rejectedNames.clear();
      s.clips = new WeakMap();
      s.clip = null;
      if (s.detail) s.detail = { fromSeq: s.seq + 1, startMs: ms() };
      ev('diag.cleared');
    }
    // One coherent copy of everything, for Help, copy and save.
    function snapshot(extra = {}) {
      const strip = (r) => ({ ...r, ...(r.data && { data: { ...r.data } }) });
      const seen = new Set();
      const all = [...(s.capture?.events ?? []), ...s.kept, ...s.buf.slice(s.head)].filter((r) => r && !seen.has(r.seq) && seen.add(r.seq)).sort((a, b) => a.seq - b.seq).map(strip);
      return {
        schema: DIAG_SCHEMA,
        ...extra,
        recording: {
          mode: s.mode, startedAt: start, elapsedMs: ms(), clearedAtMs: s.clearedAt,
          ...(s.detail && { detailed: { startMs: s.detail.startMs, fromSeq: s.detail.fromSeq, endsInMs: Math.max(0, DIAG_LIMITS.detailed.ms - (ms() - s.detail.startMs)) } }),
          ...(s.capture && { capture: { fromSeq: s.capture.fromSeq, toSeq: s.capture.toSeq, startMs: s.capture.startMs, endMs: s.capture.endMs, ended: s.capture.ended, events: s.capture.events.length, bytes: s.capture.bytes } }),
          limits: { standard: DIAG_LIMITS.standard, detailed: DIAG_LIMITS.detailed, eventBytes: DIAG_LIMITS.eventBytes, keep: DIAG_LIMITS.keep },
          usage: { events: live(), bytes: s.bytes, kept: s.kept.length, keptBytes: s.keptBytes, openOps: s.open.size, aggSlots: s.agg.size },
          counters: { ...s.counters, evicted: { ...s.counters.evicted }, rejectedNames: Object.fromEntries(s.rejectedNames) },
        },
        operations: { open: [...s.open.values()].map((h) => ({ operation: h.ref, kind: h.kind, clipFrom: h.clip, ageMs: Math.round(now() - h.t0) })), done: s.opLog.map((o) => ({ ...o })) },
        events: all,
      };
    }
    return {
      ev, op, cancelAll, clipRef, viewerStart, viewerEnd, startDetailed, stopDetailed, mark, clear, snapshot,
      get mode() { return s.mode; }, get clip() { return s.clip; }, get viewer() { return s.viewer; },
      detailEndsIn: () => (s.detail ? Math.max(0, DIAG_LIMITS.detailed.ms - (ms() - s.detail.startMs)) : 0),
      stats: () => ({ events: live(), bytes: s.bytes, kept: s.kept.length, open: s.open.size, agg: s.agg.size, byKey: s.byKey.size, opLog: s.opLog.length, capture: s.capture?.events.length ?? 0 }),
    };
  }
  // Symptom summary: what the timeline shows, never a cause it can't show.
  const DIAG_STAGE_NAMES = [['requested', 'navigation requested'], ['viewer', 'viewer updated'], ['attached', 'media attached'],
    ['source', 'source available'], ['loading', 'loading'], ['progress', 'playback progress']];
  const DIAG_TROUBLE = ['playback.start_timeout', 'playback.no_progress', 'playback.error', 'playback.hidden'];
  function diagSummary(snap) {
    const ev = snap.events;
    const out = [];
    const troubled = [...new Set(ev.filter((r) => r.clip && DIAG_TROUBLE.includes(r.event)).map((r) => r.clip))].slice(-3);
    for (const clip of troubled) {
      const of = ev.filter((r) => r.clip === clip);
      const first = (pred) => of.find(pred);
      const nav = snap.operations.done.find((o) => o.clipTo === clip && ['nav.step', 'feed.switch', 'feed.open'].includes(o.kind) && o.outcome === 'succeeded');
      const stages = {
        requested: nav ? { seq: nav.startSeq, what: `${nav.kind} ${nav.operation}` } : null,
        viewer: first((r) => r.event === 'viewer.clip'),
        attached: first((r) => r.event === 'playback.attach'),
        source: first((r) => r.event === 'playback.stage' && r.data?.stage === 'source'),
        loading: first((r) => r.event === 'playback.stage' && ['metadata', 'data'].includes(r.data?.stage)),
        progress: first((r) => r.event === 'playback.stage' && r.data?.stage === 'progress'),
      };
      let last = null;
      let next = null;
      for (const [k, label] of DIAG_STAGE_NAMES) {
        if (stages[k]) last = [label, stages[k].seq];
        else if (k !== 'requested' && !next) next = label;
      }
      const trouble = of.filter((r) => DIAG_TROUBLE.includes(r.event));
      const t = trouble[0];
      const st = t.data?.ready !== undefined ? ` (readyState ${t.data.ready ?? '?'}, networkState ${t.data.net ?? '?'}, ${t.data.visible === false ? 'tab hidden' : 'tab visible'}${t.data.paused ? ', paused' : ''}${t.data.aheadMs !== undefined ? `, ${t.data.aheadMs} ms buffered ahead` : ''})` : '';
      const rec = snap.operations.done.filter((o) => o.kind === 'recovery.reseek' && (o.clipFrom === clip));
      const open = snap.operations.open.filter((o) => o.kind === 'recovery.reseek' && o.clipFrom === clip);
      const recText = rec.length
        ? rec.map((o) => `recovery ${o.operation} (#${o.startSeq}) → ${o.outcome}${o.outcome === 'timeout' ? ' (progress not confirmed)' : o.outcome === 'succeeded' ? ' (progress resumed)' : ''}${o.reason && o.reason !== 'confirmed' ? `, ${o.reason}` : ''} after ${o.ms} ms (#${o.endSeq})`).join('; ')
        : open.length ? 'recovery in progress' : 'no recovery attempted';
      out.push(`Clip ${clip}: last confirmed stage “${last ? last[0] : 'none'}”${last ? ` (#${last[1]})` : ''}; ${next ? `“${next}” not confirmed` : 'all stages reached'}; first problem ${t.event} #${t.seq}${st}${trouble.length > 1 ? `, ${trouble.length - 1} more` : ''}; ${recText}.`);
    }
    for (const gap of ev.filter((r) => ['viewer.no_media','viewer.feed_missing'].includes(r.event)).slice(-3)) {
      const retry = snap.operations.done.find((o) => o.kind === 'recovery.retry' && o.startSeq > gap.seq &&
        ev.some((r) => r.seq === o.startSeq && r.viewer === gap.viewer) &&
        !ev.some((r) => r.seq > gap.seq && r.seq < o.startSeq && ['viewer.clip','viewer.exit','viewer.no_media','viewer.feed_missing'].includes(r.event)));
      out.push(`Viewer ${gap.viewer}: ${gap.event === 'viewer.no_media' ? 'feed found; active media attachment unconfirmed' : 'viewer entered; feed attachment unconfirmed'} (#${gap.seq}); ${retry ? 'retry ' + retry.outcome : 'no completed retry recorded'}.`);
    }
    const ops = snap.operations.done.filter((o) => o.outcome === 'timeout' || o.outcome === 'failed');
    const byKind = {};
    for (const o of ops) (byKind[`${o.kind} ${o.outcome}${o.reason ? ` (${o.reason})` : ''}`] ??= []).push(o.endSeq);
    for (const [k, seqs] of Object.entries(byKind)) out.push(`${k}: ${seqs.length}× (#${seqs.slice(-3).join(', #')})${k.includes('timeout') ? ': outcome not confirmed in time' : ''}.`);
    const bad = {};
    for (const r of ev) if ((r.level === 'error' || r.level === 'warn') && r.event !== 'op.end' && !DIAG_TROUBLE.includes(r.event)) (bad[`${r.event}${r.data?.code ? ` ${r.data.code}` : ''}`] ??= []).push(r.seq);
    for (const [k, seqs] of Object.entries(bad)) out.push(`${k}: ${seqs.length} record${seqs.length > 1 ? 's' : ''} (#${seqs[0]}${seqs.length > 1 ? ` … #${seqs.at(-1)}` : ''}).`);
    const lost = snap.recording.counters.evicted.warn + snap.recording.counters.evicted.error;
    if (lost) out.push(`${lost} older warning or error record${lost > 1 ? 's' : ''} no longer held (limits).`);
    if (!out.length) out.push('No playback problems, warnings, errors or unconfirmed operations recorded.');
    out.push('Symptoms only: what happened in the page, not its cause (network, decoder or X).');
    return out;
  }
  function diagText(snap) {
    const r = snap.recording;
    const kb = (b) => `${Math.round(b / 102.4) / 10} KiB`;
    const t = (at) => diagStamp(r.startedAt ?? 0, at);
    const head = [
      `X Vibe Scroll diagnostic report · schema ${snap.schema} · app ${snap.app?.version} · ${snap.app?.runtime}`,
      `environment: ${Object.entries(snap.env ?? {}).map(([k, v]) => `${k} ${typeof v === 'object' ? JSON.stringify(v) : v}`).join(' · ')}`,
      `recording: ${r.mode}${r.detailed ? ` (detailed since ${t(r.detailed.startMs)}, stops in ${Math.round(r.detailed.endsInMs / 1000)} s)` : ''} · covers ${t(r.clearedAtMs)} to ${t(r.elapsedMs)}`
        + `${r.capture ? ` · detailed capture #${r.capture.fromSeq}–#${r.capture.toSeq} (${t(r.capture.startMs)} to ${t(r.capture.endMs)}, ${r.capture.ended})` : ''}`,
      `buffer: ${r.usage.events} events, ${kb(r.usage.bytes)} of ${r.mode === 'detailed' ? `${r.limits.detailed.events} / ${kb(r.limits.detailed.bytes)}` : `${r.limits.standard.events} / ${kb(r.limits.standard.bytes)}`} · kept warnings ${r.usage.kept}`,
      `counters: recorded ${r.counters.recorded} · aggregated ${r.counters.aggregated} · evicted ${JSON.stringify(r.counters.evicted)} · rejected events ${r.counters.rejectedEvents} · rejected fields ${r.counters.rejectedFields} · truncated ${r.counters.truncated} · late outcomes ${r.counters.late} · not in this mode ${r.counters.belowMode} · recorder faults ${r.counters.internal}`,
      `state: ${JSON.stringify(snap.state ?? {})}`,
      'summary:',
      ...snap.summary.map((l) => `  - ${l}`),
      `operations (open ${snap.operations.open.length}, last ${snap.operations.done.length} finished):`,
      ...snap.operations.open.map((o) => `  ${o.operation} ${o.kind} open ${o.ageMs} ms`),
      ...snap.operations.done.slice(-30).map((o) => `  ${o.operation} ${o.kind}${o.source ? ` (${o.source})` : ''} → ${o.outcome}${o.reason ? ` ${o.reason}` : ''} ${o.ms} ms #${o.startSeq}–#${o.endSeq}${o.clipFrom || o.clipTo ? ` ${o.clipFrom ?? '-'}→${o.clipTo ?? '-'}` : ''}`),
      `timeline (${snap.events.length} events, oldest first):`,
    ];
    return [...head, ...snap.events.map((e) => `  ${diagLine(e, r.startedAt ?? 0)}`)].join('\n');
  }
  // </diag>
  // Console mirror: the same sanitized line. Warnings and errors always (as
  // before); the rest only with localStorage['x-vibe-scroll:debug'] = '1'.
  const debugOn = (() => { try { return localStorage.getItem('x-vibe-scroll:debug') === '1'; } catch { return false; } })();
  let onDetailEnd = () => {}; // Help sets it: says so when a detailed recording ends by itself
  const diag = createDiag({
    now: () => performance.now(),
    onExpire: () => onDetailEnd(),
    out: (r, text) => {
      if (r.level === 'warn' || r.level === 'error') console.warn('[X Scroll Mode]', text);
      else if (debugOn) console.info('[X Scroll Mode]', text);
    },
  });
  const extensionRuntime = window.__xvsRuntime === 'extension';
  if (extensionRuntime) delete window.__xvsRuntime;
  const RUNTIME = extensionRuntime ? 'extension' : /^userscript/.test(runtimeHint) ? 'userscript' : 'unknown';
  const MANAGER = RUNTIME === 'userscript' ? (runtimeHint.slice(11).match(/^[A-Za-z][\w ]{0,23}$/)?.[0] ?? 'unknown') : undefined;
  diag.ev('lifecycle.init', { late: Object.hasOwn(window, '__INITIAL_STATE__'), sw: !!navigator.serviceWorker?.controller, ready: document.readyState, runtime: RUNTIME });

  // Names taken from X's code. Check here first when X changes.
  const X = {
    // enables the vertical video viewer on desktop
    flag: 'explore_relaunch_enable_immersive_web',
    // enables the creator feed (?mode=profile)
    profileFlag: 'immersive_viewer_enable_profile_viewer',
    // inline players on the timeline and post pages
    player: '[data-testid="videoPlayer"], video',
    playerBox: '[data-testid="videoPlayer"]',
    // the vertical feed, per viewer layout X serves. classic: the original client;
    // rebuilt: X's rebuilt web client (2026-12), no test id, so its snap scroller.
    // A new layout gets an entry here and a fixture in eval/viewer.test.js.
    feeds: {
      classic: '[data-testid="vss-scroll-view"]',
      rebuilt: '[data-immersive-viewer] .snap-y.overflow-y-auto',
    },
    // cached feed lists for a post in state.urt (related, creator)
    timelineKeys: (id) => [`immersiveMedia-${id}`, `immersiveProfile-${id}`],
    // media id in a playlist URL
    mediaIdInUrl: /\/(?:ext_tw_video|amplify_video|tweet_video)\/(\d+)\//,
    // a post's media in X's state (several shapes)
    mediaOf: (t) => t?.extended_entities?.media ?? t?.legacy?.extended_entities?.media ?? t?.entities?.media ?? [],
    // like / bookmark buttons; the test id flips when active
    like: '[data-testid="like"], [data-testid="unlike"]',
    liked: 'unlike',
    bookmark: '[data-testid="bookmark"], [data-testid="removeBookmark"]',
    bookmarked: 'removeBookmark',
    // repost opens a menu: Repost / Undo repost (we never pick Quote)
    repost: '[data-testid="retweet"], [data-testid="unretweet"]',
    reposted: 'unretweet',
    repostConfirm: '[data-testid="retweetConfirm"], [data-testid="unretweetConfirm"]',
    // the viewer's desktop comments drawer (built in, never turned on by X)
    drawer: '[data-testid="immersive-viewer-desktop-conversation-drawer"]',
    phoneWidth: 400,
    // React fiber key prefix on DOM nodes
    fiberKey: '__reactFiber$',
  };
  X.feed = Object.values(X.feeds).join(', ');
  // layouts that only partly work, and what to tell the user once
  const PARTIAL_LAYOUTS = { rebuilt: 'X\u2019s new viewer: use X\u2019s menu to confirm reposts' };

  const VERSION = '1.4.10'; // keep in step with @version
  const statusPath = /^\/(\w+)\/status\/(\d+)(?:\/|$)/;
  const viewerPath = /^\/\w+\/status\/\d+\/mediaViewer\/?$/i;
  const inViewer = () => viewerPath.test(location.pathname);
  const params = () => new URLSearchParams(location.search);
  // The rebuilt viewer keeps the entry URL while the user scrolls.
  const currentTweetId = () => inViewer() && feedEl()?.matches(X.feeds.rebuilt)
    ? visiblePost()?.id ?? null : params().get('currentTweet');
  const chatRoute = () => /^\/(?:i\/)?(?:chat|messages|xchat|dm)(?:\/|$)/i.test(location.pathname);
  const chatBox = '[data-testid*="chat" i], [data-testid^="DM" i], [data-testid^="message" i], [data-chat], [data-xchat], [aria-label="Chat" i], [aria-label="Messages" i], [aria-label="Meddelanden" i]';
  const inChat = t => chatRoute() || (t instanceof Element && !!t.closest(chatBox));
  // Portals (including a floating chat window) can cover a full-width feed.
  // Never claim an event just because its coordinates overlap the video.
  function viewerTarget(t) {
    if (inChat(t)) return false;
    if (t === document || t === window || t === document.body || t === document.documentElement || ui.owns(t)) return true;
    if (!(t instanceof Element)) return false;
    const feed = feedEl();
    return !!feed && (feed.contains(t) || t.contains(feed) || !!t.closest(X_UI));
  }
  // classic client: ?mode=profile; rebuilt client: ?source=profile (or me)
  const urlMode = () => (params().get('mode') === 'profile' || /^(profile|me)$/.test(params().get('source') ?? '') ? 'creator' : 'related');
  // X's rebuilt web client (2026-12): no Redux store, and its viewer works on
  // desktop without switches; the feed comes from the ?source= of the address.
  const rebuiltClient = () => !!document.querySelector('script[src*="/x-web/"], [data-immersive-viewer]');
  // A problem worth a line in the Debug log: a code from DIAG_WARNINGS and the error, if any.
  const warn = (code, e) => diag.ev('app.warning', { code, err: e });
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const fiberOf = (node) => {
    const key = Object.keys(node ?? {}).find((k) => k.startsWith(X.fiberKey));
    return key ? node[key] : null;
  };

  // Set while switching feeds, which passes through the post page briefly.
  let hopUntil = 0;
  const hopping = () => Date.now() < hopUntil;

  // Settings, stored in x.com localStorage.
  const SETTINGS_KEY = 'x-scroll-mode:settings';
  const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const LOOKS = [['glass', 'Glass', 'See-through panels'], ['minimal', 'Minimal', 'No panels, white on video']];
  const TEXT_SCALES = [0.6, 0.75, 0.85, 1, 1.15, 1.3];
  // The UI follows the window by default (1 at about a 1600 × 960 window, 70 % to 130 %); Size
  // is your own factor on top, and "Scale with window" off keeps it fixed.
  // Floor 0.7: below it buttons and text get too small to read or hit.
  const windowScale = () => clamp(Math.min(innerHeight / 960, innerWidth / 1600), 0.7, 1.3);
  const uiScale = () => settings.size * (settings.sizeFollow === false ? 1 : windowScale());
  const SIZE_BASE = 1.78; // 100% = the 1.0.9 build at 178% (1.0.13's 155% + 15%)
  const TEXT_BASE = 1.35; // text grows less than the controls, so menus and help stay compact
  const FEEDS = ['related', 'creator', 'tailored'];
  const settings = { quality: 'best', resolutionNotice: true, xOverlay: false, quickReactions: false, speed: 1, volume: 0.2, feed: 'related', skipRepeats: true, seekbar: true, collapsed: false, tucked: false, pos: null, capOn: true, capPinned: false, capBright: true, capSpot: null, capW: null, capH: null, off: false, theme: 'dark', size: 1, sizeFollow: true, tips: true, look: 'glass', guide: true, suggest: true, learnReplies: false, tastePalette: 'ghost', shortcuts: true, glassOpacity: 40, download: false, seekStep: 5, seekV: 2, loop: false, autoAdvance: true, showVideoEntry: true };
  const SEEK_STEPS = [2, 5, 15, 60, 600]; // seek step: wheel on the time and progress bar, the ⟲ / ⟳ buttons; the step button or a click on the rail time cycles it
  const stepLabel = (s) => (s >= 60 ? `${s / 60} min` : `${s} s`);
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    if (Number.isFinite(saved.glassOpacity)) settings.glassOpacity = Math.min(100, Math.max(25, Math.round(saved.glassOpacity)));
    if (typeof saved.tastePalette === 'string') settings.tastePalette = saved.tastePalette;
    if (saved.quality === 'auto' || saved.quality === 'best' || /^\d{3,4}$/.test(saved.quality)) settings.quality = saved.quality;
    if (SPEEDS.includes(saved.speed)) settings.speed = saved.speed;
    if (typeof saved.volume === 'number' && saved.volume >= 0 && saved.volume <= 1) settings.volume = saved.volume;
    if (FEEDS.includes(saved.feed)) settings.feed = saved.feed;
    // 1.0.120: the step became the ⟲ / ⟳ buttons' step too (5 s); a never-changed 2 s moves to 5 s once
    if (SEEK_STEPS.includes(saved.seekStep) && !(saved.seekV !== 2 && saved.seekStep === 2)) settings.seekStep = saved.seekStep;
    for (const k of ['resolutionNotice', 'xOverlay', 'quickReactions', 'skipRepeats', 'seekbar', 'collapsed', 'tucked', 'capOn', 'capPinned', 'capBright', 'off', 'tips', 'guide', 'suggest', 'learnReplies', 'shortcuts', 'download', 'loop', 'showVideoEntry', 'sizeFollow']) if (typeof saved[k] === 'boolean') settings[k] = saved[k];
    settings.autoAdvance = !settings.loop;
    const p = saved.pos;
    if (p && ['left', 'right'].includes(p.h) && Number.isFinite(p.x) && Number.isFinite(p.y)) {
      settings.pos = { h: p.h, x: clamp(p.x, 0, 1), y: clamp(p.y, 0, 1) };
    }
    if (saved.theme === 'light' || saved.theme === 'dark') settings.theme = saved.theme;
    if (LOOKS.some(([k]) => k === saved.look)) settings.look = saved.look;
    if (typeof saved.size === 'number') settings.size = TEXT_SCALES.find((v) => v >= saved.size) ?? 1.3; // the old textScale is dropped: its 100% was smaller
    const cp = saved.capSpot;
    if (cp && Number.isFinite(cp.x) && Number.isFinite(cp.y)) settings.capSpot = { x: clamp(cp.x, 0, 1), y: clamp(cp.y, 0, 1) };
    if (Number.isFinite(saved.capW) && saved.capW >= 180) settings.capW = saved.capW;
    if (Number.isFinite(saved.capH) && saved.capH >= 40) settings.capH = saved.capH;
  } catch { /* storage unavailable */ }
  let settingsTimer = null;
  function saveSettingsSoon() {
    clearTimeout(settingsTimer);
    settingsTimer = setTimeout(saveSettings, 160);
  }
  function flushSettings() {
    if (settingsTimer !== null) saveSettings();
  }
  function saveSettings() {
    clearTimeout(settingsTimer);
    settingsTimer = null;
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { diag.ev('storage.write_failed', { key: 'settings', err: e }); }
  }

  addEventListener('pagehide', flushSettings);

  // Power off (Shift+X or the power button under the hide button) keeps the
  // feed but hands it back to X: our controls, caption and progress bar go,
  // and so does everything we change about scrolling, keys and playback.
  const live = () => inViewer() && !settings.off;
  // The feed on screen: Tailored is X's Algorithmic feed re-ordered by us.
  const feedNow = () => (inViewer() ? (urlMode() === 'creator' ? 'creator' : settings.feed === 'tailored' ? 'tailored' : 'related') : settings.feed);
  // Where C and the end of a creator feed go back to.
  let mainFeed = settings.feed === 'tailored' ? 'tailored' : 'related';
  // While the onboarding chooser or tour is open it owns every input: registered
  // first, so nothing behind it (X, the rail, swipes, shortcuts) sees an event.
  for (const type of ['keydown', 'keyup', 'keypress', 'wheel', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'auxclick', 'contextmenu', 'touchstart', 'touchmove', 'focusin']) {
    addEventListener(type, (e) => live() && onboard.blocking() && viewerTarget(e.composedPath?.()[0] ?? e.target) && onboardView.guard(e), { capture: true, passive: false });
  }
  addEventListener('play', (e) => onboardView.holdPlay(e), true); // media events don't bubble: capture
  addEventListener('keydown', (e) => {
    if (!settings.shortcuts || ui.editingTaste() || e.isComposing || e.code !== 'KeyX' || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !inViewer()) return;
    const t = e.composedPath?.()[0] ?? e.target;
    if (!viewerTarget(t) || typing(t)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setPower(settings.off);
  }, true);

  // The viewer redirects to the post on wide screens, so report a phone-sized
  // screen.width while it is open.
  const width = {
    original: null,
    on() {
      if (this.original) return;
      const desc = Object.getOwnPropertyDescriptor(Screen.prototype, 'width');
      if (!desc?.get || !desc.configurable) throw new Error('screen.width cannot be patched in this browser');
      const real = desc.get;
      // keeps the native getter name "get width"
      const { get } = Object.getOwnPropertyDescriptor(
        { get width() { return !settings.off && !chatRoute() && (inViewer() || hopping()) ? X.phoneWidth : real.call(this); } }, 'width');
      Object.defineProperty(Screen.prototype, 'width', { ...desc, get });
      this.original = desc;
    },
    off() {
      if (!this.original) return;
      Object.defineProperty(Screen.prototype, 'width', this.original);
      this.original = null;
    },
  };

  // React Native Web's Dimensions caches screen.width and re-reads it only on
  // a resize event from visualViewport (or window when that is missing).
  function refreshDimensions() {
    const target = window.visualViewport ?? window;
    target.dispatchEvent(new Event('resize'));
    if (target !== window) dispatchEvent(new Event('resize'));
  }


  // Feature switches live in featureSwitch.defaultConfig and .user.config.
  // Original entries are saved so they can be restored on exit.
  const flags = {
    saved: new Map(), // "table|name" -> { had, entry }
    tables: (fs) => ({ defaultConfig: fs?.defaultConfig, user: fs?.user?.config }),
    on(fs, names) {
      const tables = flags.tables(fs);
      if (!tables.defaultConfig || !tables.user) throw new Error('featureSwitch tables not found in X state');
      for (const name of names) {
        for (const [tn, t] of Object.entries(tables)) {
          const key = `${tn}|${name}`;
          if (!flags.saved.has(key)) flags.saved.set(key, { had: Object.hasOwn(t, name), entry: t[name] });
          if (t[name]?.value !== true) t[name] = { ...t[name], value: true };
        }
      }
    },
    restore(fs) {
      const tables = flags.tables(fs);
      for (const [key, s] of flags.saved) {
        const [tn, name] = key.split('|');
        const t = tables[tn];
        if (!t) continue;
        if (s.had) t[name] = s.entry;
        else delete t[name];
      }
      flags.saved.clear();
    },
  };
  // The creator feed needs a second switch.
  const flagsFor = (mode) => (mode === 'creator' ? [X.flag, X.profileFlag] : [X.flag]);

  // X's Redux store, found from the React root.
  let store = null;
  function findStore() {
    if (typeof store?.getState === 'function') return store;
    if (document.querySelector('[data-immersive-viewer]')) return null;
    const root = document.getElementById('react-root');
    const stack = [];
    const seen = new Set();
    for (const node of [root, document.getElementById('root'), document.body, document.documentElement]) {
      for (const key of Object.keys(node ?? {})) {
        if (key.startsWith('__reactContainer') || key === '_reactRootContainer') stack.push(node[key]);
      }
    }
    for (let fiber = fiberOf(videoOnScreen()) ?? fiberOf(feedEl()); fiber && !seen.has(fiber); fiber = fiber.return) {
      seen.add(fiber);
      stack.push(fiber);
    }
    seen.clear();
    for (let n = 0; stack.length && n < 24000; n++) {
      const f = stack.pop();
      if (!f || seen.has(f)) continue;
      seen.add(f);
      const props = f.memoizedProps;
      for (const candidate of [props?.store, props?.value?.store, props?.value]) {
        if (typeof candidate?.getState !== 'function') continue;
        try { if (candidate.getState()?.featureSwitch) return (store = candidate); } catch { /* store not initialized */ }
      }
      stack.push(f._internalRoot?.current, f.current, f.stateNode?.current, f.sibling, f.child);
    }
    return null;
  }
  const getState = () => {
    try { return findStore()?.getState() ?? null; } catch { return null; }
  };

  // true once the feed has been opened in this tab
  let active = false;
  // Set when this script started after X (a script manager can inject late,
  // e.g. Firefox on a normal reload, when X comes from its service-worker
  // cache): the feed address to reopen once X's store is up.
  let lateFeed = null;

  // Reload inside the feed: intercept window.__INITIAL_STATE__ and set the
  // switches before X reads it.
  if (live()) {
    try {
      width.on();
      active = true;
      if (Object.hasOwn(window, '__INITIAL_STATE__')) {
        warn('late_start');
        lateFeed = location.href;
      } else {
        let value;
        Object.defineProperty(window, '__INITIAL_STATE__', {
          configurable: true,
          enumerable: true,
          get: () => value,
          set(next) {
            try { flags.on(next?.featureSwitch, flagsFor(urlMode())); } catch (e) { warn('late_switch', e); }
            value = next;
            // restore a plain data property
            Object.defineProperty(window, '__INITIAL_STATE__', { value: next, writable: true, configurable: true, enumerable: true });
          },
        });
      }
    } catch (e) {
      warn('late_prepare', e);
    }
  } else if (!settings.off && !chatRoute() && Object.hasOwn(window, '__INITIAL_STATE__')) {
    // Started late, and X may already have sent a reload in the feed to the
    // post: the page's own load address still says where it was.
    try {
      const nav = new URL(performance.getEntriesByType('navigation')[0]?.name ?? '');
      if (nav.origin === location.origin && viewerPath.test(nav.pathname) && location.pathname === nav.pathname.replace(/\/mediaViewer\/?$/i, '')) {
        warn('late_start');
        lateFeed = nav.href;
      }
    } catch { /* no load address */ }
  }

  // Video quality, fallback path: hls.js loads master playlists (.m3u8) over
  // XHR. Inside the feed, record each video's qualities and strip all but the
  // chosen variant. Auto leaves the playlist unchanged.
  function parseVariants(text) {
    const lines = text.split(/\r?\n/);
    const variants = [];
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i].startsWith('#EXT-X-STREAM-INF')) continue;
      let uri = i + 1;
      while (uri < lines.length && (!lines[uri].trim() || lines[uri].startsWith('#'))) uri++;
      const res = /RESOLUTION=(\d+)x(\d+)/.exec(lines[i]);
      variants.push({
        tag: i,
        uri,
        height: res ? Math.min(+res[1], +res[2]) : 0, // short side: 720x1280 is 720p
        bandwidth: +(/BANDWIDTH=(\d+)/.exec(lines[i])?.[1] ?? 0),
      });
    }
    variants.sort((a, b) => (b.height - a.height) || (b.bandwidth - a.bandwidth));
    return { lines, variants };
  }
  // The chosen height, or the closest lower one.
  function choose(variants, quality) {
    const cap = quality === 'best' ? Infinity : Number(quality);
    return variants.find((v) => v.height <= cap) ?? variants[variants.length - 1];
  }
  function pickVariant(text, quality) {
    if (quality === 'auto' || !text.includes('#EXT-X-STREAM-INF')) return text;
    const { lines, variants } = parseVariants(text);
    if (variants.length < 2) return text;
    const keep = choose(variants, quality);
    const drop = new Set(variants.filter((v) => v !== keep).flatMap((v) => [v.tag, v.uri]));
    return lines.filter((_, i) => !drop.has(i)).join('\n');
  }

  // Known qualities by media id, oldest first (capped at 200).
  const qualitiesByMedia = new Map();
  function rememberQualities(url, text) {
    if (!text.includes('#EXT-X-STREAM-INF')) return;
    const heights = [...new Set(parseVariants(text).variants.map((v) => v.height).filter(Boolean))];
    if (!heights.length) return;
    const id = X.mediaIdInUrl.exec(url)?.[1] ?? url;
    qualitiesByMedia.delete(id);
    qualitiesByMedia.set(id, heights);
    if (qualitiesByMedia.size > 200) qualitiesByMedia.delete(qualitiesByMedia.keys().next().value);
    ui.syncQuality();
  }

  // Qualities of the current video, best first: from its playlist, else from
  // the mp4 variants in X's state.
  function currentQualities() {
    const id = currentTweetId();
    const tweet = getState()?.entities?.tweets?.entities?.[id] ?? visibleTweet(id);
    for (const m of X.mediaOf(tweet)) {
      const known = qualitiesByMedia.get(m?.id_str ?? String(m?.id ?? ''));
      if (known) return known;
    }
    for (const m of X.mediaOf(tweet)) {
      const heights = (m?.video_info?.variants ?? [])
        .map((v) => /\/(\d+)x(\d+)\//.exec(v?.url ?? ''))
        .filter(Boolean)
        .map((r) => Math.min(+r[1], +r[2]));
      if (heights.length) return [...new Set(heights)].sort((a, b) => b - a);
    }
    return null;
  }

  // <reco> generated by tools/build.js from reco/*.js: edit those files, then run it
  // Tailored feed: post -> feature record. Pure: no X, no DOM, no network.
  //
  // Input post (built by the X adapter):
  //   { id, creator, text, hashtags: [], lang, createdAt (ms), xRank,
  //     bio (creator's profile text, optional), mentions: [] (optional),
  //     form: { dur (ms), w, h } (optional, the video's length and size),
  //     follows (you follow the creator), community (id of the X Community it
  //     was posted in), likes / reposts / replies / views (counts, optional),
  //     visual: [[word, confidence 0..1]] (optional, suggested tags from the
  //     video's own picture; the extension's prototype, never your Taste tags),
  //     reply: your own reply's text (optional), comments: [text] (optional,
  //     other people's replies already loaded on the page) }
  // Output record:
  //   { id, creator, community, lang, createdAt, xRank, quality, buzz, follows, dur,
  //     slots: Int32Array, tf: Float32Array,      every term (what the clip says, bio, form)
  //     cslots: Int32Array, ctf: Float32Array,   what the clip itself says (reco/infer.js)
  //     said }                                   false: nothing written (no words, hashtags, mentions)
  // Social context (follows, community) is not a term: it is scored on its own
  // (rank.js, infer.js), so it is never counted twice.
  // Terms are hashed into DIM slots (feature hashing), so any language works
  // with no dictionary. Weights become TF-IDF at scoring time (see vector()).
  const XVSFeatures = (() => {
    const DIM = 4096; // power of two
    const HASHTAG_WEIGHT = 2;
    const BIO_WEIGHT = 0.25;
    const BIO_WEIGHT_NO_CAPTION = 0.6;
    const FORM_WEIGHT = 0.3;
    const VISUAL_WEIGHT = 0.5; // a suggested tag is weaker than a written word
    // Comments as topic clues (Learn from comments). Your own reply's words are
    // about the clip: REPLY_WEIGHT each. Other people's comments are noisy: only
    // for a clip whose caption says little (< 3 words), only words two or more
    // comments share, the top COMMENT_TOP, at most COMMENT_WEIGHT each.
    const REPLY_WEIGHT = 0.6;
    const COMMENT_WEIGHT = 0.3;
    const COMMENT_TOP = 6;
    // Quality from the video's short side: sd < 720 <= hd < 1080 <= fhd.
    const quality = (f) => { const s = Math.min(f.w, f.h); return s >= 1080 ? 'fhd' : s >= 720 ? 'hd' : 'sd'; };
    const QUALITY_SCORE = { fhd: 1, hd: 0.7, sd: 0.2 };
    const STOP = new Set(('the and for you are with this that from have was were will just what when your they them their then than there here into over about out not but all can get got our its has had how who why too very more most some any one two new now via amp lol omg '
      + 'los las del por con para una que como pero mas este esta esto').split(' '));
    const SHORT_OK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}]/u;
    const segmenter = typeof Intl?.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;

    // FNV-1a, 32 bit.
    function hash(s) {
      let h = 0x811c9dc5;
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return h >>> 0;
    }
    const slotOf = (term) => hash(term) & (DIM - 1);

    function words(text) {
      const clean = String(text || '').normalize('NFKC').toLowerCase()
        .replace(/https?:\/\/\S+/g, ' ')
        .replace(/[@#][\p{L}\p{N}_]+/gu, ' ');
      const raw = segmenter
        ? Array.from(segmenter.segment(clean)).filter((s) => s.isWordLike).map((s) => s.segment)
        : clean.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
      const out = [];
      for (let w of raw) {
        if (/^\p{N}+$/u.test(w) || STOP.has(w)) { out.push(null); continue; }
        if (w.length < (SHORT_OK.test(w) ? 2 : 3)) { out.push(null); continue; }
        if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1); // plural
        out.push(w);
      }
      return out; // null marks a break, so pairs never span a dropped word
    }

    // What the clip itself says, with counts: words, adjacent word pairs,
    // hashtags, @mentions, suggested visual tags.
    function content(post, ws = words(post.text)) {
      const tf = new Map();
      const add = (t, n = 1) => tf.set(t, (tf.get(t) || 0) + n);
      for (let i = 0; i < ws.length; i++) {
        if (!ws[i]) continue;
        add(ws[i]);
        if (ws[i + 1]) add(`${ws[i]} ${ws[i + 1]}`);
      }
      const tags = new Set((post.hashtags || []).map((h) => String(h).toLowerCase()));
      for (const m of String(post.text || '').matchAll(/#([\p{L}\p{N}_]+)/gu)) tags.add(m[1].toLowerCase());
      for (const t of tags) add(`#${t}`, HASHTAG_WEIGHT);
      // @accounts named in the post: often the topic (a team, a show, a brand)
      for (const m of new Set((post.mentions || []).map((h) => String(h).toLowerCase()))) add(`@${m}`);
      for (const [w, conf] of post.visual || []) {
        const v = words(w).filter(Boolean)[0];
        if (v && conf > 0) add(v, VISUAL_WEIGHT * Math.min(1, conf));
      }
      return tf;
    }

    // Every term: the clip's content, the creator's bio, the video's form.
    function terms(post, ws = words(post.text), tf = content(post, ws)) {
      const add = (t, n = 1) => tf.set(t, (tf.get(t) || 0) + n);
      // The creator's bio says what they usually post: light, single words,
      // stronger when the caption says little.
      const bioWeight = ws.filter(Boolean).length < 3 ? BIO_WEIGHT_NO_CAPTION : BIO_WEIGHT;
      for (const w of new Set(words(post.bio).filter(Boolean))) add(w, bioWeight);
      for (const w of new Set(words(post.reply).filter(Boolean))) add(w, REPLY_WEIGHT);
      if (post.comments?.length && ws.filter(Boolean).length < 3) {
        const n = new Map();
        for (const c of post.comments) for (const w of new Set(words(c).filter(Boolean))) n.set(w, (n.get(w) || 0) + 1);
        [...n].filter(([, k]) => k >= 2).sort((a, b) => b[1] - a[1]).slice(0, COMMENT_TOP)
          .forEach(([w, k]) => add(w, COMMENT_WEIGHT * Math.min(1, k / 3)));
      }
      // Normalising a vector made entirely of video dimensions would turn a
      // weak format hint into a perfect topic match between unrelated clips.
      if (!tf.size) return tf;
      // The video's form, as light tokens: what you like is learned like a topic.
      const f = post.form;
      if (f?.dur > 0) add(`~len:${f.dur < 15e3 ? 'short' : f.dur < 60e3 ? 'mid' : f.dur < 180e3 ? 'long' : 'xlong'}`, FORM_WEIGHT);
      if (f?.w > 0 && f?.h > 0) {
        const r = f.w / f.h;
        add(`~shape:${r < 0.8 ? 'tall' : r <= 1.25 ? 'square' : 'wide'}`, FORM_WEIGHT);
        add(`~q:${quality(f)}`, FORM_WEIGHT);
      }
      return tf;
    }

    // How fast a post is gathering likes, reposts and replies, 0..1:
    // engagement per hour since posting, log-scaled (about 1 at 2,000 an hour).
    function buzz(post, now) {
      const n = (+post.likes || 0) + 2 * (+post.reposts || 0) + 3 * (+post.replies || 0);
      if (!(n > 0) || !post.createdAt) return 0;
      const hours = Math.max(0.5, ((now ?? Date.now()) - post.createdAt) / 36e5);
      return Math.min(1, Math.log10(1 + n / hours) / 3.3);
    }

    function hashed(tf) {
      const bySlot = new Map();
      for (const [t, n] of tf) {
        const s = slotOf(t);
        bySlot.set(s, (bySlot.get(s) || 0) + n);
      }
      const slots = Int32Array.from([...bySlot.keys()].sort((a, b) => a - b));
      return [slots, Float32Array.from(slots, (s) => bySlot.get(s))];
    }

    function extract(post) {
      const ws = words(post.text);
      const written = content(post, ws);
      const said = (post.visual?.length ? content({ ...post, visual: null }, ws) : written).size > 0;
      const [cslots, ctf] = hashed(written);
      const [slots, tf] = hashed(terms(post, ws, written));
      return {
        id: String(post.id),
        creator: String(post.creator ?? ''),
        community: post.community ? String(post.community) : '',
        lang: post.lang || '',
        createdAt: +post.createdAt || 0,
        xRank: Number.isFinite(post.xRank) ? post.xRank : Infinity,
        quality: post.form?.w > 0 && post.form?.h > 0 ? QUALITY_SCORE[quality(post.form)] : 0.5, // 0..1, unknown = 0.5
        buzz: buzz(post),
        follows: !!post.follows,
        dur: +post.form?.dur || 0,
        slots,
        tf,
        cslots,
        ctf,
        said,
      };
    }

    // Document frequencies for IDF, over every post seen.
    function corpus() {
      return { n: 0, df: new Uint32Array(DIM) };
    }
    function addToCorpus(c, rec, previousSlots) {
      if (previousSlots) {
        for (const s of previousSlots) c.df[s]--;
      } else c.n++;
      for (const s of rec.slots) c.df[s]++;
    }

    // TF-IDF weights, L2-normalised, cached on the record per corpus size.
    // part 'c': the content terms only (cslots / ctf).
    function vector(rec, c, part) {
      const key = part === 'c' ? '_cvec' : '_vec';
      if (rec[`${key}N`] === c.n) return rec[key];
      const slots = part === 'c' ? rec.cslots || [] : rec.slots;
      const tfs = part === 'c' ? rec.ctf : rec.tf;
      const v = new Float32Array(slots.length);
      let norm = 0;
      for (let i = 0; i < v.length; i++) {
        const idf = Math.log((c.n + 1) / (c.df[slots[i]] + 1)) + 1;
        const tf = tfs[i];
        v[i] = (tf >= 1 ? 1 + Math.log(tf) : tf) * idf; // light terms (bio) stay below 1
        norm += v[i] * v[i];
      }
      norm = Math.sqrt(norm) || 1;
      for (let i = 0; i < v.length; i++) v[i] /= norm;
      rec[key] = v;
      rec[`${key}N`] = c.n;
      return v;
    }

    // Cosine between two records (both vectors are unit length).
    function similarity(a, b, c) {
      const va = vector(a, c);
      const vb = vector(b, c);
      let i = 0;
      let j = 0;
      let dot = 0;
      while (i < a.slots.length && j < b.slots.length) {
        if (a.slots[i] === b.slots[j]) dot += va[i++] * vb[j++];
        else if (a.slots[i] < b.slots[j]) i++;
        else j++;
      }
      return dot;
    }

    return { DIM, hash, words, content, terms, buzz, extract, corpus, addToCorpus, vector, similarity };
  })();

  // Tailored feed: what you like in this session, as a ledger of posts. Pure.
  //
  // Each post you reacted to has one entry with one bounded value, so several
  // actions on the same post are one piece of evidence, not several:
  //   - Super Like = +1 and Less (topic) = -1: explicit, they win over the rest;
  //     a Super Like recharges on each new visit to the post: given again it
  //     adds with diminishing returns (1, 1.5, 1.75 at most);
  //   - passive signals (like, bookmark, repost, watched) combine with
  //     diminishing returns and stop at PASSIVE_CAP;
  //   - a reply you wrote counts like a repost; curiosity (comments opened,
  //     profile visited) adds at most CURIOUS_CAP;
  //   - a quick skip is a small minus, only when nothing positive was seen.
  // Two layers are rebuilt from the ledger:
  //   session = every entry at its value; recent = the same, halved for every
  //   RECENT_HALF newer posts, so recent intent leads without erasing the rest.
  // Nothing fades globally per signal, and taking a Super Like back removes the
  // post's entry exactly. Topics and creators are kept apart: "less of this
  // creator" never touches the topic vectors.
  const XVSProfile = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const RECENT_HALF = 4; // posts
    const PASSIVE_CAP = 0.5; // a Super Like is 1
    const CURIOUS_CAP = 0.1;
    const CREATOR_PASSIVE_CAP = 0.15;
    const STACK_SHARE = 0.35; // extra actions on one post reinforce the strongest signal
    const MAX_POSTS = 200;
    const MORE_MAX = 3; // Super Likes that add up on one post (one per visit)
    const moreWeight = (n) => 2 - 2 ** (1 - Math.max(1, Math.min(MORE_MAX, n || 1)));
    // kind: [class, topic amount, creator delta]
    const EFFECT = {
      more: ['explicit', 1, 0.3],
      'less-topic': ['explicit', -1, -0.2],
      like: ['passive', 0.35, 0.1],
      'like-plus': ['passive', 0.05, 0],
      bookmark: ['passive', 0.5, 0.15],
      repost: ['passive', 0.6, 0.2],
      reply: ['passive', 0.6, 0.25],
      watched: ['passive', 0.1, 0.03], // scaled by clip length (watch.js)
      skip: ['passive', -0.1, -0.02],
      comments: ['curious', 0.1, 0],
      profile: ['curious', 0.05, 0.1],
    };

    function create() {
      return {
        posts: new Map(), // post id -> { creator, slots, vals, ev: {kind: scale}, explicit, seq, words }
        hidden: new Set(), // creators marked "less" (saved by the app)
        muted: new Set(), // slots switched off (tags removed in the Taste box)
        seq: 0,
        feedbacks: 0, // entries with a Super Like / Less
        likes: 0, // entries with passive evidence only
        _view: null,
      };
    }

    // One post's value: { topic in [-1, 1], creator }.
    function value(e) {
      if (e.explicit === 'more') { const w = moreWeight(e.ev.more); return { topic: w, creator: 0.3 * w }; }
      if (e.explicit === 'less-topic') return { topic: -1, creator: -0.2 };
      let miss = 1;
      let curious = 0;
      let cr = 0;
      let strongestTopic = 0;
      let strongestCreator = 0;
      let neg = 0;
      let negCr = 0;
      for (const k in e.ev) {
        if (k === 'like-plus') continue;
        const [cls, t, c] = EFFECT[k];
        const s = e.ev[k];
        if (cls === 'curious') { curious += t * s; cr += c * s; } else if (t > 0) { miss *= 1 - t * s; cr += c * s; } else { neg += t * s; negCr += c * s; }
        if (t > 0) {
          strongestTopic = Math.max(strongestTopic, cls === 'curious' ? Math.min(CURIOUS_CAP, t * s) : t * s);
          strongestCreator = Math.max(strongestCreator, c * s);
        }
      }
      // Like + counts as a like (also without a like on X: it is private) plus a little more.
      const boost = e.ev['like-plus'] ? moreWeight(e.ev['like-plus']) : 0; // one per visit: 1, 1.5, 1.75
      const likeFloor = boost ? EFFECT.like[1] : 0;
      if (boost && !e.ev.like) {
        const creatorLike = EFFECT.like[2] * boost;
        cr += creatorLike;
        strongestCreator = Math.max(strongestCreator, creatorLike);
      }
      const topicBase = Math.min(PASSIVE_CAP, Math.max(likeFloor, strongestTopic));
      const combinedTopic = Math.min(PASSIVE_CAP, Math.max(likeFloor, 1 - miss + Math.min(CURIOUS_CAP, curious)));
      const pos = topicBase + STACK_SHARE * Math.max(0, combinedTopic - topicBase) + EFFECT['like-plus'][1] * boost;
      const creatorBase = Math.min(CREATOR_PASSIVE_CAP, strongestCreator);
      const creator = creatorBase + STACK_SHARE * (Math.min(CREATOR_PASSIVE_CAP, cr) - creatorBase);
      if (pos > 0) return { topic: pos, creator };
      return { topic: neg, creator: negCr };
    }

    function recount(p) {
      p.feedbacks = 0;
      p.likes = 0;
      for (const e of p.posts.values()) { if (e.explicit) p.feedbacks++; else p.likes++; }
      p._view = null;
    }

    // rec: engine record; kind: EFFECT key, 'more-undo' or 'less-creator'.
    // opts.scale: strength (watch evidence); opts.words: readable tags for the Taste box;
    // opts.saved / opts.seed: a typed tag (seed = put back at start, as the oldest entry).
    function feedback(p, rec, kind, corpus, opts = {}) {
      if (kind === 'less-creator') {
        p.hidden.add(rec.creator);
        p._view = null;
        return;
      }
      if (kind === 'more-undo') {
        const e = p.posts.get(rec.id);
        if (e?.explicit === 'more' && e.ev.more > 1) e.ev.more -= 1; // this visit's Super Like only
        else if (e?.explicit === 'more') {
          e.explicit = null;
          delete e.ev.more;
          if (!Object.keys(e.ev).length) p.posts.delete(rec.id);
        }
        recount(p);
        return;
      }
      if (kind === 'like-plus-undo') {
        const e = p.posts.get(rec.id);
        if (e?.ev['like-plus'] > 1) e.ev['like-plus'] -= 1; // this visit's Nudge only
        else if (e?.ev['like-plus']) {
          delete e.ev['like-plus'];
          if (!Object.keys(e.ev).length) p.posts.delete(rec.id);
        }
        recount(p);
        return;
      }
      const effect = Object.hasOwn(EFFECT, kind) ? EFFECT[kind] : null;
      if (!effect) throw new Error(`unknown feedback: ${kind}`);
      let e = p.posts.get(rec.id);
      if (!e) {
        const v = F.vector(rec, corpus);
        e = { creator: rec.creator, slots: Int32Array.from(rec.slots), vals: Float32Array.from(v), ev: {}, explicit: null, seq: 0, words: opts.words || [] };
        p.posts.set(rec.id, e);
      }
      const scale = Math.max(0, Math.min(1, opts.scale ?? 1));
      if (kind === 'more' && opts.stack && e.explicit === 'more') e.ev.more = Math.min(MORE_MAX, (e.ev.more || 1) + 1); // a new visit's Super Like adds
      else if (kind === 'like-plus' && opts.stack && e.ev[kind]) e.ev[kind] = Math.min(MORE_MAX, e.ev[kind] + 1); // a new visit's Nudge adds
      else e.ev[kind] = Math.max(e.ev[kind] || 0, scale); // the same action twice is still one
      if (effect[0] === 'explicit') e.explicit = kind;
      if (opts.words?.length && !e.words.length) e.words = opts.words;
      if (opts.saved) e.saved = true; // a typed Taste tag: kept by the app across sessions
      e.seq = opts.seed ? 0 : ++p.seq; // newest evidence leads the recent layer; re-seeded tags start oldest
      if (p.posts.size > MAX_POSTS) {
        const drop = [...p.posts].filter(([, x]) => !x.saved).sort((a, b) => a[1].seq - b[1].seq)[0];
        if (drop) p.posts.delete(drop[0]);
      }
      recount(p);
    }

    // A post's terms changed (comments or your reply arrived): its evidence
    // keeps its strength and uses the new terms.
    function refresh(p, rec, corpus) {
      const e = p.posts.get(rec.id);
      if (!e) return;
      const v = F.vector(rec, corpus);
      e.slots = Int32Array.from(rec.slots);
      e.vals = Float32Array.from(v);
      p._view = null;
    }

    // Remove only a confirmed account action, retaining independent evidence.
    function undoAction(p, id, kind) {
      const e = p.posts.get(id);
      if (!e?.ev[kind]) return;
      delete e.ev[kind];
      if (!Object.keys(e.ev).length) p.posts.delete(id);
      recount(p);
    }

    // Forget one post's evidence entirely (exact undo).
    function remove(p, id) { p.posts.delete(id); recount(p); }
    const unhide = (p, creator) => { p.hidden.delete(creator); p._view = null; };
    function mute(p, slots) { for (const s of slots) p.muted.add(s); p._view = null; }
    function unmute(p, slots) { for (const s of slots) p.muted.delete(s); p._view = null; }

    // The layers, rebuilt when the ledger changes.
    function view(p) {
      if (p._view) return p._view;
      const liked = new Float32Array(F.DIM);
      const recent = new Float32Array(F.DIM);
      const disliked = new Float32Array(F.DIM);
      const creators = new Map();
      let mass = 0;
      const order = [...p.posts.values()].sort((a, b) => b.seq - a.seq);
      order.forEach((e, age) => {
        const { topic, creator } = value(e);
        if (creator && e.creator) creators.set(e.creator, Math.max(-1, Math.min(1, (creators.get(e.creator) || 0) + creator)));
        if (!topic) return;
        const arr = topic > 0 ? liked : disliked;
        const w = Math.abs(topic);
        const r = topic > 0 ? w * 0.5 ** (age / RECENT_HALF) : 0;
        for (let i = 0; i < e.slots.length; i++) {
          const s = e.slots[i];
          if (p.muted.has(s)) continue;
          arr[s] += w * e.vals[i];
          if (r) recent[s] += r * e.vals[i];
        }
        if (topic > 0) mass += w;
      });
      // Manual topic levels set the positive match strength at ranking time.
      for (const [slot, level] of p.levels || []) {
        liked[slot] = level / 5;
        recent[slot] = level / 5;
      }
      // ... and the strength of Less words (same 1-10 scale).
      for (const [slot, level] of p.lessLevels || []) disliked[slot] = level / 5;
      for (const c of p.hidden) creators.set(c, -1);
      p._view = { liked, recent, disliked, creators, mass };
      return p._view;
    }

    // Taste tags from the ledger: word -> [weight, posts that taught it].
    function tags(p) {
      const out = new Map();
      for (const e of p.posts.values()) {
        const { topic } = value(e);
        if (topic <= 0) continue;
        for (const w of e.words) { const t = out.get(w) || [0, 0]; out.set(w, [t[0] + topic, t[1] + (e.saved ? 99 : 1)]); }
      }
      return out;
    }

    const r5 = (x) => +x.toFixed(4);
    // Plain JSON for session storage. Hidden creators are saved by the app.
    function toJSON(p) {
      return {
        v: 2,
        seq: p.seq,
        posts: [...p.posts].filter(([, e]) => !e.saved).map(([id, e]) => [id, e.creator, [...e.slots], [...e.vals].map(r5), e.ev, e.explicit, e.seq, e.words]),
        muted: [...p.muted],
      };
    }
    function fromJSON(j) {
      const p = create();
      if (j?.v !== 2 || !Array.isArray(j.posts)) return p;
      p.seq = +j.seq || 0;
      for (const row of j.posts) {
        if (!Array.isArray(row)) continue;
        const [id, creator, slots, vals, ev, explicit, seq, words] = row;
        if (!Array.isArray(slots) || !Array.isArray(vals) || slots.length !== vals.length) continue;
        if (slots.some((s) => !(s >= 0 && s < F.DIM))) continue;
        const clean = {};
        for (const k of Object.keys(ev || {})) if (Object.hasOwn(EFFECT, k)) clean[k] = Math.max(0, Math.min(k === 'more' || k === 'like-plus' ? MORE_MAX : 1, k === 'more' || k === 'like-plus' ? Math.round(+ev[k] || 0) : +ev[k] || 0));
        p.posts.set(String(id), {
          creator: String(creator ?? ''), slots: Int32Array.from(slots), vals: Float32Array.from(vals, (x) => +x || 0), ev: clean,
          explicit: explicit === 'more' || explicit === 'less-topic' ? explicit : null, seq: +seq || 0,
          words: Array.isArray(words) ? words.map(String).slice(0, 6) : [],
        });
      }
      for (const s of j.muted || []) if (s >= 0 && s < F.DIM) p.muted.add(s | 0);
      recount(p);
      return p;
    }

    return { RECENT_HALF, PASSIVE_CAP, CURIOUS_CAP, MORE_MAX, EFFECT, create, value, feedback, refresh, undoAction, remove, unhide, mute, unmute, view, tags, toJSON, fromJSON };
  })();

  // Tailored feed: what a clip is probably about when its caption says little,
  // from the other clips around it. Pure: no X, no DOM, no network.
  //
  // Two groups, built from the posts in the pool (what the clips themselves
  // say: words, hashtags, mentions; never the bio, form or social context):
  //   creator   = the creator's other clips;
  //   community = the other clips posted in the same X Community.
  // A group's topic is the mean of its clips' content vectors, leaving the
  // scored clip out, so it grows with the share of clips about your topic. At
  // least two clips must be about it (cosine >= onTopic with what you like):
  // one good clip among unrelated ones gives nothing, a mixed creator gives
  // little, and a bio alone gives nothing (it is not content).
  // Confidence n / (n + K) grows with the clips seen.
  // rank.js turns these into two capped scores, kept apart from the clip's own
  // topic match (see there).
  const XVSInfer = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const OPTS = { minCreator: 2, minCommunity: 3, k: 2, agree: 2, onTopic: 0.1 };

    // recs: pool records; hidden: creators you hid (left out of community topics).
    function build(recs, corpus, hidden = new Set()) {
      const creators = new Map();
      const communities = new Map();
      const put = (map, key, r, v) => {
        let g = map.get(key);
        if (!g) map.set(key, (g = { sum: new Map(), n: 0, ids: new Set(), recs: [] }));
        for (let i = 0; i < v.length; i++) g.sum.set(r.cslots[i], (g.sum.get(r.cslots[i]) || 0) + v[i]);
        g.n++;
        g.ids.add(r.id);
        g.recs.push(r);
      };
      for (const r of recs) {
        if (!r.cslots?.length) continue; // nothing written: says nothing about its group
        const v = F.vector(r, corpus, 'c');
        if (r.creator) put(creators, r.creator, r, v);
        if (r.community && !hidden.has(r.creator)) put(communities, r.community, r, v);
      }
      return { corpus, creators, communities };
    }

    // Per context: each group's dot with your liked / recent / disliked layers,
    // and which of its clips are about what you like.
    function prepare(groups, layers, nLiked) {
      const dots = new Map();
      dots.hit = new Set();
      for (const map of [groups.creators, groups.communities]) {
        for (const g of map.values()) {
          const d = [0, 0, 0, 0]; // liked, recent, disliked, clips on your topic
          for (const [s, x] of g.sum) { d[0] += layers[0][s] * x; d[1] += layers[1][s] * x; d[2] += layers[2][s] * x; }
          if (nLiked) {
            for (const r of g.recs) {
              const v = F.vector(r, groups.corpus, 'c');
              let dot = 0;
              for (let i = 0; i < v.length; i++) dot += layers[0][r.cslots[i]] * v[i];
              if (dot / nLiked >= OPTS.onTopic) { d[3]++; dots.hit.add(r.id); }
            }
          }
          dots.set(g, d);
        }
      }
      return dots;
    }

    // A group's mean dot with each layer, without rec. null under min clips.
    function mean(groups, dots, g, rec, layers, min) {
      if (!g) return null;
      const own = g.ids.has(rec.id);
      const n = g.n - (own ? 1 : 0);
      if (n < min) return null;
      const d = dots.get(g).slice();
      const agree = d[3] - (own && dots.hit.has(rec.id) ? 1 : 0);
      if (agree < OPTS.agree) return null;
      if (own) {
        const v = F.vector(rec, groups.corpus, 'c');
        for (let i = 0; i < v.length; i++) for (let j = 0; j < 3; j++) d[j] -= layers[j][rec.cslots[i]] * v[i];
      }
      return { liked: d[0] / n, recent: d[1] / n, disliked: d[2] / n, conf: n / (n + OPTS.k), n, agree };
    }

    // Related communities: their topic matches what you like. Returns
    // [[id, match]] best first (match: the liked layer's mean dot, 0..1).
    function related(groups, dots, min = 0.05) {
      const out = [];
      for (const [id, g] of groups.communities) {
        const [l, , dis, agree] = dots.get(g);
        if (g.n < OPTS.minCommunity || agree < OPTS.agree) continue;
        const m = (l / g.n) * (g.n / (g.n + OPTS.k));
        if (m >= min && dis < l / 2) out.push([id, m]);
      }
      return out.sort((a, b) => b[1] - a[1]);
    }

    // Search words for a related community: words that several of its clips
    // share, led by the ones you like. Only when at least one is a word you
    // like, so the search stays on your topic, not the whole community's.
    function queryWords(texts, liked, n = 3, exclude = new Set()) {
      const count = new Map();
      for (const t of texts) for (const w of new Set(F.words(t).filter(Boolean))) if (!exclude.has(w)) count.set(w, (count.get(w) || 0) + 1);
      const slot = (w) => F.hash(w) & (F.DIM - 1);
      const scored = [...count].filter(([, c]) => c >= 2).map(([w, c]) => [w, c * (1 + 4 * Math.max(0, liked[slot(w)])), liked[slot(w)] > 0]);
      scored.sort((a, b) => b[1] - a[1]);
      return scored.slice(0, n).filter((x) => x[2]).map((x) => x[0]);
    }

    return { OPTS, build, prepare, mean, related, queryWords };
  })();

  // Tailored feed: one score per candidate. Pure.
  //   score = 1.0 match(session) + 1.0 match(recent) - 0.8 match(disliked)
  //         + 0.5 creator + fresh x freshness + 0.05 X's own rank + 0.1 (quality - 0.5)
  //         + 0.15 buzz (engagement per hour) + 0.1 you follow the creator
  //         - 0.5 len x band distance (only matters when no clip of your lengths is left)
  //         + creator topic + community topic (inferred, below)
  // fresh = 0.6 x (1 - age): the Age preference (0 fresh .. 1 any time), 0.3 by default.
  // bands: the Clip length choice, a bitmask over BANDS (0 = any length).
  // Clips outside the chosen bands are left out (fitsLength); when none of the
  // chosen length is left, the nearest bands come first (lengthFit).
  // match(L) = (L . x) / (|L| + SHRINK): cosine similarity times a confidence
  // |L| / (|L| + SHRINK) that grows with the evidence behind L. One Super Like
  // on an identical post gives 0.5; a lone weak signal (0.1) gives ~0.09, not a
  // full-strength topic. Hidden creators get -Infinity and are never shown.
  //
  // A clip with nothing written (no caption words, hashtags or mentions)
  // matches at half its strength: only its creator's bio and its form speak.
  //
  // Inferred topic (infer.js), for clips whose caption says little. Three
  // scores are kept apart:
  //   direct    = the clip's own match (the first two terms above);
  //   creator   = the same match on the mean of the creator's other clips;
  //   community = the same on the mean of the community's other clips.
  // Each inferred score only adds what the clip's own match lacks, so a word
  // or hashtag that already matched is not counted again:
  //   creator   = min(0.3, conf x max(0, match - direct))
  //   community = min(0.1, 0.5 x conf x max(0, match - max(direct, creator match)))
  // Nothing is inferred for a clip that matches a Less topic, or from a group
  // whose clips lean towards one; hidden creators stay hidden.
  const XVSRank = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const P = typeof XVSProfile !== 'undefined' ? XVSProfile : require('./profile.js');
    const I = typeof XVSInfer !== 'undefined' ? XVSInfer : require('./infer.js');
    const WEIGHTS = {
      liked: 1, recent: 1, disliked: 0.8, creator: 0.5, fresh: 0.6, prior: 0.05, quality: 0.1, buzz: 0.15, follows: 0.1, len: 0.5, shrink: 1,
      creatorTopic: 1, creatorCap: 0.3, communityTopic: 0.5, communityCap: 0.1, unsaid: 0.5,
    };
    const PREFS = { age: 0.5, bands: 0 };
    const HOUR = 36e5;

    const norm = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); };

    // 1 under 6 hours old, then halves every 24 hours.
    const freshness = (age) => (age <= 6 * HOUR ? 1 : 0.5 ** ((age - 6 * HOUR) / (24 * HOUR)));
    // Clip length bands (ms, upper bounds): under 30 s, 30-60 s, 1-3 min,
    // 3-10 min, 10-30 min, 30 min and more (X allows hours-long videos).
    const BANDS = [3e4, 6e4, 18e4, 6e5, 18e5, Infinity];
    const bandOf = (dur) => BANDS.findIndex((b) => dur < b);
    // In a chosen band, or of unknown length (kept: X didn't say).
    const fitsLength = (dur, bands) => !bands || !(dur > 0) || !!(bands & (1 << bandOf(dur)));
    // Bands between a clip and the nearest chosen band (0 inside; 0 unknown).
    const bandDistance = (dur, bands) => {
      if (!bands || !(dur > 0)) return 0;
      const b = bandOf(dur);
      let d = Infinity;
      for (let i = 0; i < BANDS.length; i++) if (bands & (1 << i)) d = Math.min(d, Math.abs(i - b));
      return d;
    };
    // 0 in a chosen band; -1 per band away, at most -2.
    const lengthFit = (dur, bands) => -Math.min(2, bandDistance(dur, bands)) || 0;
    // The clips to serve for a length choice: the chosen lengths; when none is
    // left, only the nearest length that has clips (never "any length").
    // Returns { recs, nearest } (nearest: true when it fell back).
    function byLength(recs, bands) {
      if (!bands) return { recs, nearest: false };
      const known = recs.filter((r) => r.dur > 0);
      const fit = known.filter((r) => fitsLength(r.dur, bands));
      if (fit.length || !known.length) return { recs: fit.length ? fit : recs, nearest: !fit.length && recs.length > 0 };
      const d = Math.min(...known.map((r) => bandDistance(r.dur, bands)));
      return { recs: known.filter((r) => bandDistance(r.dur, bands) === d), nearest: true };
    }
    // 1 for X's first pick of a page, falling to 0 at the end; 0 for cached posts.
    const prior = (xRank, pageSize) => (Number.isFinite(xRank) && pageSize > 1 ? 1 - Math.min(xRank, pageSize - 1) / (pageSize - 1) : 0);

    // Precompute what does not depend on the candidate.
    // groups: infer.build() over the pool (optional; none = no inferred topic).
    function context(profile, corpus, now, pageSize, weights = WEIGHTS, prefs = PREFS, groups = null) {
      const v = P.view(profile);
      const w = { ...WEIGHTS, ...weights };
      const pr = { ...PREFS, ...prefs };
      w.fresh *= 1 - Math.max(0, Math.min(1, pr.age));
      w.bands = pr.bands | 0;
      const layers = [v.liked, v.recent, v.disliked];
      // Passive skips also carry generic length and shape tokens. Only explicit
      // topic matches veto positive inferences and the session adjustment.
      const less = new Set();
      for (const e of profile.posts.values()) {
        if (e.explicit === 'less-topic') for (const slot of e.slots) less.add(slot);
      }
      const nLiked = norm(v.liked);
      const dots = groups ? I.prepare(groups, layers, nLiked) : null;
      return { profile, v, corpus, now, pageSize, w, groups, dots, layers, less, nLiked, nRecent: norm(v.recent), nDisliked: norm(v.disliked) };
    }

    // A group's topic match on the same scale as the clip's own (0 when unsure).
    function groupMatch(ctx, g, rec, min) {
      const m = I.mean(ctx.groups, ctx.dots, g, rec, ctx.layers, min);
      if (!m) return 0;
      const w = ctx.w;
      const liked = ctx.nLiked ? m.liked / (ctx.nLiked + w.shrink) : 0;
      const recent = ctx.nRecent ? m.recent / (ctx.nRecent + w.shrink) : 0;
      const disliked = ctx.nDisliked ? m.disliked / (ctx.nDisliked + w.shrink) : 0;
      if (disliked > 0 && disliked >= liked / 2) return 0; // the group leans to a Less topic
      return m.conf * (w.liked * liked + w.recent * recent);
    }

    // total: blended score; session: the same with the session layer standing
    // in for recent intent (used for slots kept for earlier interests).
    function score(ctx, rec) {
      const p = ctx.profile;
      if (p.hidden.has(rec.creator)) return { total: -Infinity, session: -Infinity, liked: 0, recent: 0, disliked: 0, sim: 0, direct: 0, creatorTopic: 0, communityTopic: 0 };
      const v = F.vector(rec, ctx.corpus);
      const L = ctx.v.liked;
      const R = ctx.v.recent;
      const D = ctx.v.disliked;
      let dl = 0;
      let dr = 0;
      let dd = 0;
      for (let i = 0; i < v.length; i++) {
        const s = rec.slots[i];
        dl += L[s] * v[i];
        dr += R[s] * v[i];
        dd += D[s] * v[i];
      }
      const w = ctx.w;
      // A clip that says nothing itself matches only through the creator's bio
      // and its form: what the creator usually posts, not what this clip is.
      const said = rec.said === false ? w.unsaid : 1;
      const liked = ctx.nLiked ? (said * dl) / (ctx.nLiked + w.shrink) : 0;
      const recent = ctx.nRecent ? (said * dr) / (ctx.nRecent + w.shrink) : 0;
      const disliked = ctx.nDisliked ? dd / (ctx.nDisliked + w.shrink) : 0;
      const base = -w.disliked * disliked
        + w.creator * (ctx.v.creators.get(rec.creator) || 0)
        + w.fresh * freshness(ctx.now - rec.createdAt)
        + w.prior * prior(rec.xRank, ctx.pageSize)
        + (w.quality || 0) * ((rec.quality ?? 0.5) - 0.5) // sharper video, a small lift
        + (w.buzz || 0) * (rec.buzz || 0)
        + (w.follows || 0) * (rec.follows ? 1 : 0)
        + w.len * lengthFit(rec.dur, w.bands);
      const direct = w.liked * liked + w.recent * recent;
      let creatorTopic = 0;
      let communityTopic = 0;
      const less = ctx.less.size > 0 && rec.cslots.some(slot => ctx.less.has(slot));
      if (ctx.groups && !less) {
        const cm = groupMatch(ctx, ctx.groups.creators.get(rec.creator), rec, I.OPTS.minCreator);
        creatorTopic = Math.min(w.creatorCap, w.creatorTopic * Math.max(0, cm - direct));
        if (rec.community) {
          const mm = groupMatch(ctx, ctx.groups.communities.get(rec.community), rec, I.OPTS.minCommunity);
          communityTopic = Math.min(w.communityCap, w.communityTopic * Math.max(0, mm - Math.max(direct, cm)));
        }
      }
      const inferred = creatorTopic + communityTopic;
      return {
        total: base + direct + inferred,
        session: base + (w.liked + w.recent) * liked + inferred,
        liked, recent, disliked, less, direct, creatorTopic, communityTopic,
        sim: ctx.nLiked ? dl / ctx.nLiked : 0, // plain cosine, for diagnostics
      };
    }

    return { WEIGHTS, PREFS, BANDS, bandOf, freshness, fitsLength, bandDistance, lengthFit, byLength, prior, context, groupMatch, score };
  })();

  const XVSCompose = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const R = typeof XVSRank !== 'undefined' ? XVSRank : require('./rank.js');
    const OPTS = { variety: 0.2, varietyWindow: 3, capShort: [5, 1], capLong: [20, 2], exploreEvery: 6, sessionEvery: 6, sessionAt: 3, top: 200 };

    // Per-creator counts in the last n-1 picks, so a new pick keeps the cap for any n slots.
    function counts(picks, n) {
      const m = new Map();
      for (const r of picks.slice(-(n - 1))) m.set(r.creator, (m.get(r.creator) || 0) + 1);
      return m;
    }

    // candidates: records (new page + cache); returns { order: [rec], explore: [bool], cold }
    function compose({ candidates, recent = [], shown = new Set(), profile, corpus, now, pageSize, slots, opts = OPTS, weights, prefs, adjust, groups = null, offset = 0, mediaOf = () => [] }) {
      const ctx = R.context(profile, corpus, now, pageSize, weights, prefs, groups);
      // opts.own (Your taste, far stop): only your own search finds, ranked even before any feedback, never X's pick
      const cold = !opts.own && profile.feedbacks === 0 && !profile.likes;
      let cand = candidates.filter((r) => !shown.has(r.id) && !profile.hidden.has(r.creator));
      if (cold) cand = cand.filter((r) => Number.isFinite(r.xRank)); // X's own page only
      const scored = cand.map((r) => (cold ? null : R.score(ctx, r)));
      if (adjust && !cold) {
        const shortlist = [...cand.keys()].sort((a, b) => scored[b].total - scored[a].total).slice(0, 100);
        for (const i of shortlist) {
          const delta = adjust(cand[i]);
          scored[i].total += scored[i].less ? Math.min(0, delta) : delta;
        }
      }
      let score = cand.map((r, i) => (cold ? -r.xRank : scored[i].total));
      let wide = cand.map((r, i) => (cold ? -r.xRank : scored[i].session));
      // Only the best TOP by either score (plus X's own page, for explore slots)
      // can win a slot; cutting the rest keeps the slot loop cheap for a big cache.
      if (cand.length > opts.top) {
        const set = new Set([...cand.keys()].sort((a, b) => score[b] - score[a]).slice(0, opts.top));
        for (const i of [...cand.keys()].sort((a, b) => wide[b] - wide[a]).slice(0, opts.top >> 2)) set.add(i);
        cand.forEach((r, i) => { if (Number.isFinite(r.xRank)) set.add(i); });
        const idx = [...set];
        cand = idx.map((i) => cand[i]);
        score = idx.map((i) => score[i]);
        wide = idx.map((i) => wide[i]);
      }
      const m = cand.length;
      const alive = new Uint8Array(m).fill(1);
      const byX = [...cand.keys()].filter((i) => Number.isFinite(cand[i].xRank)).sort((a, b) => cand[a].xRank - cand[b].xRank);
      // Similarity of each candidate to the last few picks, newest last.
      const win = Math.max(0, opts.varietyWindow | 0);
      const sims = Array.from({ length: win }, () => new Float64Array(m));
      const useVariety = !cold && opts.variety > 0 && win > 0;
      const remember = (q) => {
        sims.push(sims.shift());
        const row = sims[win - 1];
        for (let i = 0; i < m; i++) row[i] = alive[i] ? F.similarity(cand[i], q, corpus) : 0;
      };
      const picks = recent.slice(-20);
      if (useVariety) for (const q of picks.slice(-win)) remember(q);
      const order = [];
      const explore = [];
      const n = Math.min(slots, m);
      for (let k = 0; k < n; k++) {
        const short = counts(picks, opts.capShort[0]);
        const long = counts(picks, opts.capLong[0]);
        if (!alive.some(Boolean)) break;
        const fits = (i) => (short.get(cand[i].creator) || 0) < opts.capShort[1] && (long.get(cand[i].creator) || 0) < opts.capLong[1];
        let anyFits = false;
        for (let i = 0; i < m && !anyFits; i++) anyFits = alive[i] && fits(i);
        const ok = (i) => alive[i] && (!anyFits || fits(i)); // caps give way only when nothing fits
        const isExplore = !cold && !opts.own && (offset + k + 1) % opts.exploreEvery === 0; // offset: slots filled on earlier pages
        const sessionSlot = !cold && opts.sessionEvery > 0 && (offset + k + 1) % opts.sessionEvery === opts.sessionAt % opts.sessionEvery;
        const sc = sessionSlot ? wide : score;
        let pick = isExplore ? byX.find(ok) ?? -1 : -1;
        const explored = pick >= 0;
        if (pick < 0) {
          let best = -Infinity;
          for (let i = 0; i < m; i++) {
            if (!ok(i)) continue;
            let s = sc[i];
            if (useVariety) {
              let mx = 0;
              for (let w = 0; w < win; w++) if (sims[w][i] > mx) mx = sims[w][i];
              s -= opts.variety * mx;
            }
            if (s > best || pick < 0) { best = s; pick = i; }
          }
        }
        alive[pick] = 0;
        const keys = mediaOf(cand[pick]);
        if (keys.length) for (let i = 0; i < m; i++) {
          if (alive[i] && mediaOf(cand[i]).some((key) => keys.includes(key))) alive[i] = 0;
        }
        picks.push(cand[pick]);
        order.push(cand[pick]);
        explore.push(explored);
        if (useVariety) remember(cand[pick]);
      }
      return { order, explore, cold };
    }

    return { OPTS, compose };
  })();

  // Tailored feed: how a clip was watched, from playback samples. Pure.
  //
  // Counts qualified playback: media time that advanced while the clip was
  // visible and playing, the tab was showing and the player had data. Seeks,
  // jumps, paused or buffering time and hidden tabs add nothing. Media time is
  // what counts, so 2x speed covers the clip in half the wall time; an advance
  // faster than the playback rate allows is a jump and is dropped.
  //
  // Sample (one per tick, ~250 ms):
  //   { now (ms), ct (s), dur (s), rate, paused, seeking, ready, hidden, visible }
  // judge() turns the finished observation into weak evidence or null (unknown).
  const XVSWatch = (() => {
    const OPTS = {
      slack: 0.3, // s of media time allowed beyond rate x wall time (timer jitter)
      maxGap: 1500, // ms between samples; longer gaps (throttled tab) count nothing
      minPlayed: 1, // s of qualified playback before anything is judged
      skipUnder: 2, // s: left after playing less than this = weak "less"
      skipMinDur: 8, // s: only for clips at least this long
      fullShortLen: 20, // s: a full watch of a shorter clip counts less
      minLenFactor: 0.3,
      longClip: 120, // s: from here, watching half the clip counts as watched
      replayMin: 3, // s of qualified playback after a deliberate replay
    };

    function start(id) {
      return { id, q: 0, dur: 0, lastT: null, lastCt: 0, lastOk: false, loops: 0, seeks: 0, replayAt: null };
    }

    function step(s, x, o = OPTS) {
      if (Number.isFinite(x.dur) && x.dur > 0) s.dur = x.dur;
      const rate = Number.isFinite(x.rate) && x.rate > 0 ? x.rate : 0;
      const ok = !!x.visible && !x.hidden && !x.paused && !x.seeking && !!x.ready && rate > 0 && Number.isFinite(x.ct);
      if (x.seeking) s.seeks++;
      if (ok && s.lastOk && s.lastT != null) {
        const wall = (x.now - s.lastT) / 1000;
        const media = x.ct - s.lastCt;
        if (media < 0) s.loops++; // looped or sought back: nothing counted for this step
        else if (wall > 0 && wall * 1000 <= o.maxGap && media <= wall * rate + o.slack) s.q += media;
        else if (wall * 1000 <= o.maxGap) s.seeks++; // a jump forward: dropped
        // else: a long gap (throttled tab): dropped
      }
      s.lastT = x.now;
      s.lastCt = Number.isFinite(x.ct) ? x.ct : s.lastCt;
      s.lastOk = ok;
      return s;
    }

    // A seek made with our own controls (wheel, keys, bar). Back to the start
    // from the second half = a deliberate replay. X's automatic loop is not one.
    function userSeek(s, from, to) {
      if (s.dur > 0 && to < from && from >= s.dur * 0.5 && to <= s.dur * 0.2) s.replayAt = s.q;
      return s;
    }

    // how = 'swipe' (moved to another clip) or 'exit' (left the viewer, page hidden).
    // Returns { kind: 'watched' | 'skip', scale } or null when intent is unknown.
    function judge(s, how = 'swipe', o = OPTS) {
      if (!s || !(s.dur > 0) || s.q < o.minPlayed) return null; // never really played: unknown
      const frac = Math.min(1, s.q / s.dur);
      const lenFactor = Math.max(o.minLenFactor, Math.min(1, s.dur / o.fullShortLen));
      const replayed = s.replayAt != null && s.q - s.replayAt >= Math.min(o.replayMin, s.dur * 0.3);
      if (frac >= 0.9 || (s.dur >= o.longClip && frac >= 0.5) || replayed) return { kind: 'watched', scale: lenFactor };
      if (how === 'swipe' && s.q < o.skipUnder && s.dur >= o.skipMinDur && !s.loops && !s.seeks) return { kind: 'skip', scale: 1 }; // sought around: intent unclear
      return null; // partly watched: neutral
    }

    return { OPTS, start, step, userSeek, judge };
  })();

  // Tailored feed: which search to run next, if any. Pure: no network.
  //
  // A small queue of supported queries (a Super Liked post's topic, a typed
  // tag, or a well `similar:<id>` / `detail:<id>`: X's own recommendations
  // for a clip you loved), so the latest search does not decide all further retrieval:
  //   - a new query runs at once when the limits allow, else waits its turn;
  //   - refills (next pages) go to the query with the fewest pages per unit of
  //     support, so earlier supported interests keep getting candidates;
  //   - a query whose support is taken back (Super Like undone, tag removed) is
  //     dropped; its in-flight request is cancelled and late results discarded.
  // Limits: one request at a time; 15 s between searches (3 s when you ask);
  // the same words once per 10 min; next pages every 30 s at most, for 30 min after
  // the query was added. On HTTP 429: wait for the server's reset time (at
  // least 15 min). On other errors: back off 1, 2, 4 ... 30 min. A query is
  // retired when X has no next page or two pages in a row bring nothing new.
  const XVSDiscover = (() => {
    const OPTS = {
      size: 6, gap: 15e3, userGap: 3e3, sameQuery: 6e5, refillGap: 3e4, window: 18e5,
      backoff: 6e4, backoffMax: 18e5, rateLimit: 9e5, emptyPages: 2,
    };

    function create() {
      return { queue: [], last: -Infinity, busy: null, blockedUntil: 0, errors: 0, done: new Map(), stats: { sent: 0, ok: 0, failed: 0, limited: 0, dropped: 0, stale: 0 } };
    }

    const allowed = (d, now, gap) => !d.busy && now >= d.blockedUntil && now - d.last >= gap;

    // A wait can originate in a different tab. Preserve the first turn of
    // topics still eligible when the wait began, even after a suspended tab
    // wakes. Never extend a finished topic or an active pagination window.
    function waitUntil(d, until, since, o = OPTS) {
      d.blockedUntil = Math.max(d.blockedUntil, until);
      for (const waiting of d.queue) {
        if (!waiting.started && !waiting.retired && since - waiting.at < o.window)
          waiting.at = Math.max(waiting.at, d.blockedUntil);
      }
    }

    function begin(d, entry, now) {
      const job = { query: entry.query, cursor: entry.cursor, owner: entry.owner, entry };
      d.busy = job;
      d.last = now;
      entry.started = true;
      entry.ranAt = now;
      if (!entry.cursor) d.done.set(entry.query, now);
      d.stats.sent++;
      return job;
    }

    // A new supported query. Returns a job to run now, or null.
    function add(d, { query, owner, support = 1, strategy, byUser = false }, now, o = OPTS) {
      if (!query) return null;
      for (const [key, at] of d.done) if (now - at >= o.sameQuery) d.done.delete(key);
      let entry = d.queue.find((e) => e.query === query);
      if (entry) {
        entry.support = Math.max(entry.support, support);
        entry.owners.add(owner);
        if (!byUser) return null; // already queued or running
      } else {
        if (!byUser && now - (d.done.get(query) ?? -Infinity) < o.sameQuery) return null;
        entry = { query, owner, strategy, owners: new Set([owner]), support, cursor: null, started: false, runs: 0, empty: 0, at: Math.max(now, d.blockedUntil), ranAt: -Infinity, retired: false };
        d.queue.unshift(entry);
        if (d.queue.length > o.size) {
          // evict the least supported idle query, oldest first
          const idle = d.queue.filter((e) => e !== entry && d.busy?.entry !== e);
          const out = idle.sort((a, b) => a.support - b.support || a.at - b.at)[0];
          if (out) d.queue.splice(d.queue.indexOf(out), 1);
        }
      }
      if (entry.started && !byUser) return null;
      if (byUser && d.busy?.entry !== entry) {
        // Explicit reruns get a new paging window, still subject to the shared gate.
        Object.assign(entry, { cursor: null, started: false, retired: false, refreshed: false, runs: 0, empty: 0, at: Math.max(now, d.blockedUntil) });
      }
      return allowed(d, now, byUser ? o.userGap : o.gap) ? begin(d, entry, now) : null;
    }

    // Support taken back. Returns the running job to cancel, if it was this one.
    function remove(d, owner) {
      let cancel = null;
      for (const e of [...d.queue]) {
        e.owners.delete(owner);
        if (e.owners.size) continue;
        d.queue.splice(d.queue.indexOf(e), 1);
        d.stats.dropped++;
        if (d.busy?.entry === e) cancel = d.busy;
      }
      return cancel;
    }

    function removeQuery(d, query) {
      const index = d.queue.findIndex(entry => entry.query === query);
      if (index < 0) return null;
      const [entry] = d.queue.splice(index, 1);
      d.stats.dropped++;
      return d.busy?.entry === entry ? d.busy : null;
    }

    // A feed page arrived: maybe fetch more for one queued query.
    function next(d, now, o = OPTS, planner = null) {
      if (!allowed(d, now, o.gap)) return null;
      const live = d.queue.filter((e) => !e.retired && now - e.at < o.window);
      const fresh = live.find((e) => !e.started); // waited for its first turn
      if (fresh) return begin(d, fresh, now);
      if (now - d.last <= o.refillGap) return null; // as 1.0.37: more than a minute
      // First pages always get their turn. Only refills compete on observed quality.
      const cost = e => {
        if (!planner) return (e.runs + 1) / e.support;
        const votes = [...planner.votes.values()].filter(v => v.query === e.query);
        const reward = votes.reduce((sum, v) => sum + Math.sign(v.value), 0) / (votes.length + 6);
        return (e.runs + 1) / (e.support * (1 + reward * 0.6));
      };
      const more = live.filter(e => e.cursor).sort((a, b) => cost(a) - cost(b) || a.ranAt - b.ranAt)[0];
      return more ? begin(d, more, now) : null;
    }

    // Is a finished job still wanted? (false: its query was dropped meanwhile)
    const current = (d, job) => d.queue.includes(job.entry);

    // res: { ok, status, retryAfter (ms), cursor, found }, or { skipped } when
    // nothing could be sent (a well whose request shape is unknown): retired, no penalty.
    function done(d, job, res, now, o = OPTS) {
      if (d.busy === job) d.busy = null;
      const e = job.entry;
      if (res.skipped) { e.retired = true; return; }
      if (res.ok) {
        d.errors = 0;
        d.stats.ok++;
        if (!current(d, job)) { d.stats.stale++; return; }
        e.refreshed = false;
        e.runs++;
        e.cursor = res.cursor && res.cursor !== job.cursor ? res.cursor : null;
        e.empty = res.found ? 0 : e.empty + 1;
        if (!e.cursor || e.empty >= o.emptyPages) e.retired = true;
        return;
      }
      d.stats.failed++;
      if (res.status === 429) {
        d.stats.limited++;
        const until = now + Math.max(o.rateLimit, Number.isFinite(res.retryAfter) ? res.retryAfter : 0);
        if (!e.runs) e.started = false;
        waitUntil(d, until, job.entry.ranAt, o);
        return;
      }
      if (!e.runs) e.started = false; // first page failed: try again after the wait
      if (res.aborted) return;
      d.errors++;
      const gap = Math.min(o.backoffMax, o.backoff * 2 ** (d.errors - 1));
      const until = now + Math.max(gap, res.retryAfter || 0);
      if (res.retryAfter > gap) waitUntil(d, until, e.ranAt, o);
      else d.blockedUntil = Math.max(d.blockedUntil, until);
      if (res.refresh) return;
      if (res.status >= 400 && res.status < 500) e.retired = true; // this query is refused: don't repeat it
    }

    // Auto search tags: the few strongest taste-meter tags that Tailored searches
    // for on its own, refreshed as your taste moves. Pure: no network.
    //   current:    [{ w, weight, since }], the tags searched now
    //   candidates: [[w, weight]], strongest first (topTags: learned weights and
    //               your tag levels; Less of, hidden and muted words already left out)
    // A tag that left the candidates (removed, moved to Less of) goes at once.
    // Otherwise a tag holds its place for a while after it joined: 3 min for a
    // weak tag up to 12 min for the strongest. After that a challenger replaces
    // the weakest one only when it is clearly stronger (x1.25), so close
    // rivals don't swap back and forth.
    const ROTATE = { size: 3, holdMin: 18e4, holdMax: 72e4, margin: 1.25 };
    function rotate(current, candidates, now, o = ROTATE) {
      const weightOf = new Map(candidates.filter(([, v]) => v > 0));
      const top = Math.max(0, ...weightOf.values()) || 1;
      const set = current.filter((t) => weightOf.has(t.w)).map((t) => ({ ...t, weight: weightOf.get(t.w) }));
      const hold = (t) => o.holdMin + (o.holdMax - o.holdMin) * Math.min(1, t.weight / top);
      const rivals = [...weightOf].filter(([w]) => !set.some((t) => t.w === w));
      for (const [w, weight] of rivals) {
        if (set.length < o.size) { set.push({ w, weight, since: now }); continue; }
        const free = set.filter((t) => now - t.since >= hold(t)).sort((a, b) => a.weight - b.weight)[0];
        if (!free || weight <= free.weight * o.margin) break; // rivals only get weaker from here
        set[set.indexOf(free)] = { w, weight, since: now };
      }
      set.sort((a, b) => b.weight - a.weight);
      const key = (s) => s.map((t) => t.w).sort().join('|');
      return { set, changed: key(set) !== key(current) };
    }

    // One vote per clip. Keep provenance and recent signals out of saved profiles.
    function planner() {
      return { sources: new Map(), votes: new Map(), misses: new Map() };
    }
    function remember(map, key, value, limit) {
      map.delete(key);
      map.set(key, value);
      if (map.size > limit) map.delete(map.keys().next().value);
    }
    // How much a strategy kind has earned: votes on the clips it found, and a miss when its last page found none.
    function weight(p, kind) {
      const votes = [...p.votes.values()].filter(v => v.kind === kind);
      const reward = votes.reduce((s,v) => s + v.value, 0) / (4 + votes.length);
      return Math.max(0.3, Math.min(2, 1 + reward)) * (p.misses.get(kind) ? 0.4 : 1);
    }
    function attribute(p, kind, ids, query) {
      if (kind) p.misses.set(kind, ids.length ? 0 : 1);
      for (const id of ids) remember(p.sources, id, { kind, query }, 1200);
    }
    function vote(p, id, value, details = {}) {
      if (!value) return p.votes.delete(id);
      remember(p.votes, id, { ...details, value, ...p.sources.get(id) }, 60);
    }
    function plan(p, d, now, tags, less, hidden, random = Math.random, neighbors = []) {
      const safe = w => typeof w === 'string' && /^[\p{L}\p{N}_][\p{L}\p{N}_ -]{0,47}$/u.test(w) && !/^(OR|AND|NOT)$/i.test(w);
      const quote = w => /[ -]/.test(w) ? '"' + w + '"' : w;
      const group = a => a.length === 1 ? a[0] : '(' + a.join(' OR ') + ')';
      const words = [...new Set(tags.filter(w => safe(w) && !less.includes(w)))];
      if (!words.length) return null;
      const core = words.slice(0, 3).map(quote);
      const base = group(core);
      const exclude = less.filter(safe).slice(-3).map(w => '-' + quote(w));
      const recent = [...p.votes.values()].slice(-16).reverse().filter(v => v.value > 0 && !hidden.has(v.creator));
      const frequent = (key, pattern, min) => {
        const counts = new Map();
        for (const v of recent) if (v[key] && pattern.test(v[key])) counts.set(v[key], (counts.get(v[key]) || 0) + 1);
        return [...counts].filter(([, n]) => n >= min).sort((a,b) => b[1] - a[1]).map(([k]) => k);
      };
      const handles = frequent('handle', /^\w{1,15}$/, 2).slice(0, 3);
      const lang = frequent('lang', /^[a-z]{2}$/, 3)[0];
      const focus = recent.flatMap(v => v.words || []).find(w => words.includes(w) && quote(w) !== core[0]);
      const options = [];
      function offer(kind, share, ...parts) {
        const query = [...parts, ...exclude, 'filter:videos'].join(' ');
        if (d.queue.some(e => e.query === query && !e.retired && now - e.at < OPTS.window) ||
            now - (d.done.get(query) ?? -Infinity) < OPTS.sameQuery) return;
        options.push({ kind, query, weight: share * weight(p, kind) });
      }
      offer('core', 35, base);
      if (focus || core.length > 1) offer('focus', 20, core[0], focus ? quote(focus) : core[1]);
      offer('popular', 15, base, 'min_faves:100');
      if (words.length > 3) offer('related', 10, group(words.slice(3).map(quote)));
      if (handles.length) offer('creator', 10, group(handles.map(h => 'from:' + h)));
      const adjacent = neighbors.filter(w => safe(w) && !less.includes(w) && !words.includes(w)).slice(0, 2);
      if (adjacent.length) offer('adjacent', 12, base, group(adjacent.map(quote)));
      offer('fresh', 5, base, 'within_time:24h');
      if (lang) offer('language', 5, base, 'lang:' + lang);
      let draw = random() * options.reduce((sum, item) => sum + item.weight, 0);
      return options.find(item => (draw -= item.weight) < 0) || null;
    }

    return { planner, plan, vote, attribute, weight, OPTS, ROTATE, create, add, remove, removeQuery, next, current, done, waitUntil, rotate };
  })();

  // Tab-local evidence. Never retain response objects or media in the topic index.
  const XVSSession = (() => {
    const R = typeof XVSRank !== 'undefined' ? XVSRank : require('./rank.js');
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const W = typeof XVSWatch !== 'undefined' ? XVSWatch : require('./watch.js');

    function create() {
      return { library: new Map(), observations: new Map(), exposures: [], bands: R.BANDS.map(() => new Map()) };
    }
    function put(map, key, value, limit) {
      map.delete(key);
      map.set(key, value);
      if (map.size > limit) map.delete(map.keys().next().value);
    }
    function index(s, rec, src, stop, pool) {
      const words = [...new Set([...(src.hashtags || []).map(w => w.toLowerCase()), ...F.words(src.text)]
        .filter(w => w && w.length <= 40 && !stop.has(w)))].slice(0, 8);
      // Valuable records can outlive the arrival-order index. Keep their topics
      // available while they can be played or still supply outcome evidence.
      if (s.library.size >= 2400 && !s.library.has(rec.id)) {
        for (const id of s.library.keys()) {
          if (pool?.has(id) || s.observations.has(id)) continue;
          s.library.delete(id);
          break;
        }
      }
      put(s.library, rec.id, { creator: rec.creator, words }, 2400);
    }
    // Require independent creators. A single prolific account can't create a link.
    function related(s, seeds, hidden, excluded) {
      const base = new Set(seeds.flatMap(w => [w, ...F.words(w).filter(Boolean)]));
      const counts = new Map();
      let rows = 0, matches = 0;
      for (const { creator, words } of s.library.values()) {
        if (!creator || hidden.has(creator) || !words.length) continue;
        rows++;
        const hit = words.some(w => base.has(w));
        if (hit) matches++;
        for (const w of words) {
          if (base.has(w)) continue;
          const info = counts.get(w) || { seen: 0, hits: 0 };
          info.seen++;
          if (hit) {
            info.hits++;
            (info.creators ??= new Set()).add(creator);
          }
          counts.set(w, info);
        }
      }
      // A common caption filler is not a related topic. Require more overlap
      // than expected from its frequency once there is a comparison population.
      const ranked = [];
      for (const [word, info] of counts) {
        if (!(info.creators?.size >= 2) || excluded(word)) continue;
        const excess = info.hits - (rows - matches >= 8 ? matches * info.seen / rows : 0);
        if (excess > 0) ranked.push([word, info.creators.size]);
      }
      return ranked.sort((a, b) => b[1] - a[1]).slice(0, 6).map(([word]) => word);
    }

    // Keep the newest half intact, including the incoming page. Prune in batches.
    function trim(pool, limit, profile, corpus, active, seen) {
      if (pool.size <= limit) return;
      const ctx = R.context(profile, corpus, Date.now(), 1);
      const counts = new Map();
      for (const { rec } of pool.values()) counts.set(rec.creator, (counts.get(rec.creator) || 0) + 1);
      const old = [];
      for (const it of pool.values()) {
        if (old.length >= limit / 2) break;
        const r = it.rec;
        if (r.id === active) continue;
        const value = !it.result || it.liked || seen(it) || profile.hidden.has(r.creator) ? -Infinity :
          R.score(ctx, r).total + (it.mine ? 0.2 : 0) + 0.15 / counts.get(r.creator);
        old.push({ id: r.id, value });
      }
      old.sort((a, b) => a.value - b.value);
      for (const { id } of old.slice(0, Math.ceil(limit / 12))) pool.delete(id);
    }

    function expose(s, rec) {
      if (s.exposures.at(-1)?.id === rec.id) return;
      s.exposures.push(rec);
      if (s.exposures.length > 20) s.exposures.shift();
    }
    // Compare a partial view only with earlier, qualified views of similar length.
    function judge(s, w, how) {
      const result = W.judge(w, how);
      if (result || how !== 'swipe' || !w.dur || w.q < 5 || w.seeks || w.loops) return result;
      const history = s.bands[R.bandOf(w.dur * 1000)];
      const samples = history.size - Number(history.has(w.id));
      if (samples < 8) return null;
      const fraction = w.q / w.dur;
      let sum = 0;
      for (const [id, value] of history) if (id !== w.id) sum += value;
      const mean = sum / samples;
      if (fraction >= Math.max(0.2, mean + 0.15)) return { kind: 'watched', scale: 0.5 };
      return null;
    }
    function observe(s, rec, w, result) {
      if (!(w.dur > 0 && w.q >= 1)) return;
      const band = R.bandOf(w.dur * 1000);
      const previous = s.observations.get(rec.id);
      // A return can correct an early skip. Replays never multiply evidence.
      if (previous && (result?.kind !== 'watched' || result.scale <= previous.value)) return;
      if (!w.seeks && !w.loops) put(s.bands[band], rec.id, Math.min(1, w.q / w.dur), 48);
      put(s.observations, rec.id, { band, value: result?.kind === 'skip' ? -1 : result?.scale || 0 }, 200);
    }

    // Empirical outcomes by topic, creator and duration. Shrink small samples
    // towards the viewer's own mean. Read actions from the ledger so undo works.
    function context(s, profile, relatedWords, preview) {
      const stats = new Map();
      const empty = () => ({ watched: 0, skipped: 0, saved: 0, count: 0 });
      const total = empty();
      const allowed = w => !profile.muted.has(F.hash(w) & (F.DIM - 1));
      const keys = (row, band) => {
        const list = row.words.filter(allowed).map(w => '#' + w);
        if (band >= 0) list.push(band);
        if (row.creator) list.push('@' + row.creator);
        return list;
      };
      for (const [id, sample] of s.observations) {
        const row = s.library.get(id);
        if (!row || profile.hidden.has(row.creator)) continue;
        const e = profile.posts.get(id)?.ev || {};
        const action = e.more || e.bookmark || e.repost ? 1 : e.like ? 0.75 : 0;
        function count(a) {
          a.count++;
          if (e['less-topic']) { a.skipped++; return; }
          a.saved += action;
          if (sample.value > 0) a.watched += sample.value;
          if (sample.value < 0 && !action) a.skipped++;
        }
        count(total);
        for (const key of keys(row, sample.band)) {
          if (!stats.has(key)) stats.set(key, empty());
          count(stats.get(key));
        }
      }
      // Estimate the lift over this viewer's usual response once per feature.
      // One occurrence is too little evidence to generalise.
      const lifts = new Map();
      if (total.count >= 8) for (const [key, a] of stats) {
        if (a.count < 2) continue;
        const above = field => (a[field] - a.count * total[field] / total.count) / (a.count + 6);
        lifts.set(key, 0.18 * above('watched') + 0.3 * above('saved') - 0.22 * above('skipped'));
      }
      const recent = [];
      const used = new Set();
      for (const r of s.exposures.slice().reverse()) {
        if (profile.hidden.has(r.creator) || used.has(r.id)) continue;
        used.add(r.id);
        const ev = profile.posts.get(r.id)?.ev || {};
        const prior = s.observations.get(r.id)?.value;
        const observed = preview?.id === r.id ? Math.max(prior ?? -1, preview.value) : prior;
        const signal = ev['less-topic'] ? -1 : ev.more || ev.bookmark || ev.repost || ev.like || ev['like-plus'] ? 1 : observed || 0;
        const words = new Set(s.library.get(r.id)?.words.filter(allowed));
        recent.push({words, weight: 0.23 * signal * 0.55 ** recent.length});
        if (recent.length === 5) break;
      }
      return rec => {
        const row = s.library.get(rec.id);
        if (!row) return 0;
        let lift = 0;
        let count = 0;
        for (const key of keys(row, rec.dur > 0 ? R.bandOf(rec.dur) : -1)) {
          if (!lifts.has(key)) continue;
          lift += lifts.get(key);
          count++;
        }
        lift /= Math.max(1, count);
        if (row.words.some(w => relatedWords.includes(w))) lift += 0.06;
        let repeats = 0;
        for (const other of recent) {
          let shared = 0;
          for (const word of row.words) if (other.words.has(word)) shared++;
          if (!shared) continue;
          const match = shared / Math.sqrt(row.words.length * other.words.size);
          lift += other.weight * match;
          if (match >= 0.45) repeats++;
        }
        return Math.max(-0.35, Math.min(0.3, lift - 0.12 * Math.max(0, repeats - 2)));
      };
    }
    return { create, index, related, trim, expose, judge, observe, context };
  })();
  // </reco>

  // Tailored feed: X's feed pages are re-ordered on arrival by the engine
  // above, from your More / Less presses and your likes. Video posts X loads
  // elsewhere on x.com (Home, profiles) join the pool. Nothing leaves the page.
  // X is handed short pages, so it asks for the next one sooner and a press
  // shows within a few swipes; the posts held back stay in the pool.
  const SHORT_PAGE = 4;
  // Long-video search (beta): X's search has no documented length filter, so
  // it looks for words long videos tend to carry, with your top tags; only
  // clips of your lengths count as found (others still feed the pool).
  const LONG_BANDS = 0b110000; // 10-30 min, 30+ min (XVSRank.BANDS)
  function effectiveBands(bands) {
    if (!(bands & LONG_BANDS)) return bands;
    const first = [0, 1, 2, 3].find((i) => bands & (1 << i)) ?? 4;
    return 63 & (63 << first);
  }

  const LONG_WORDS = '"full video" OR "full episode" OR "full match" OR "full game" OR podcast OR documentary OR livestream OR lecture OR interview OR "15 min" OR "30 min" OR "1 hr" OR "1 hour"';
  const isLongQuery = (q) => q.includes('"full episode"');
  // Common words excluded from search queries.
  const SEARCH_STOP = new Set(('off like look watch watching video videos clip clips make made makes making going gonna wanna want wants know knew see seen saw way even still really much many time times day days today tonight '
    + 'got get gets getting one two three just never ever back down only also people person thing things guy guys man men woman women when then this that what which '
    + 'same took take takes taking give gave given come came comes coming went goes doing done did does said says say tell told think thought feel felt '
    + 'new old good bad best better worst great nice big small little long last first next every other another each such own most more less very too '
    + 'here there where while after before again ever since until about above below over under into onto from with without within through '
    + 'him her his hers she they them their theirs our ours your yours mine its it\'s i\'m you\'re can\'t don\'t didn\'t won\'t isn\'t '
    + 'would could should might must shall will can may need needs let lets keep kept put puts set use used try tried trying '
    + 'yes yeah wow omg lol lmao bro guys literally actually literally basically right left full part side end start well now soon later '
    + 'something anything nothing everything someone anyone everyone always sometimes often around ago away live real true').split(' '));
  const TAILORED_KEY = 'x-vibe-scroll:tailored'; // saved choices: typed tags, Less words, hidden creators
  const TASTE_PROFILES_KEY = 'x-vibe-scroll:tailored-profiles';
  const TASTE_PROFILE_LIMIT = 20;
  const SESSION_KEY = 'x-vibe-scroll:tailored-session'; // this tab's session: what you did, inferred
  const BRANCH_KEY = 'x-vibe-scroll:branch'; // the branch on: its direction and your saved choices from before it
  const BRANCH_SESSION_KEY = 'x-vibe-scroll:branch-session'; // this tab's session from before the branch
  const SESSION_IDLE = 6 * 36e5; // a session left alone this long starts over (restored tabs)
  const GATE_KEY = 'x-vibe-scroll:search-gate'; // search spacing and X's waits, shared by all tabs
  // Familiar <-> New (Algorithm manager, 0..1): how often a slot is X's own pick
  // (every 12th .. 6th at 0.5 .. 3rd) and how much Tailored avoids clips like
  // the last few (0.1 .. 0.2 .. 0.35). 0.5 = the engine's defaults.
  const exploreOpts = (v) => (v <= 0.5
    ? { exploreEvery: Math.round(12 - 12 * v), variety: 0.1 + 0.2 * v }
    : { exploreEvery: Math.round(6 - 6 * (v - 0.5)), variety: 0.2 + 0.3 * (v - 0.5) });
  const OLD_MIX = { focus: 0, balanced: 0.5, explore: 1 }; // 1.0.44-1.0.46 saved a word
  const DEFAULT_POST_AGE = 0.75;
  const unit = (x, lo, hi, d) => (Number.isFinite(+x) && x !== null && x !== '' ? Math.max(lo, Math.min(hi, Math.round(+x * 100) / 100)) : d);
  // Saved choices, as stored (one shape for reading, merging and writing)
  const savedShape = (o) => {
    const typed = cleanList(o?.typed, 40);
    const hidden = Array.isArray(o?.hidden) ? [...new Set(o.hidden.map(String))].slice(-500) : [];
    const names = o?.hiddenNames && typeof o.hiddenNames === 'object' ? o.hiddenNames : {};
    const lessWords = cleanList(o?.lessWords, 20);
    const levelsOf = (m, words) => { const lv = m && typeof m === 'object' ? m : {}; return Object.fromEntries(words.filter((w) => Number.isInteger(lv[w]) && lv[w] >= 1 && lv[w] <= 10).map((w) => [w, lv[w]])); };
    return {
      typed,
      levels: levelsOf(o?.levels, typed),
      lessWords,
      lessLevels: levelsOf(o?.lessLevels, lessWords), // Less words' strength, 1-10 like More tags
      locked: cleanList(o?.locked, 60).filter((w) => typed.includes(w) || lessWords.includes(w)), // tags kept in place
      hidden,
      hiddenNames: Object.fromEntries(Object.entries(names).filter(([id, h]) => hidden.includes(id) && /^\w{1,15}$/.test(h))),
      explore: unit(o?.explore ?? OLD_MIX[o?.mix], 0, 1, 0.5), // Familiar <-> New
      // clip length: a bitmask over XVSRank.BANDS, 0 = any (1.0.47-1.0.53 saved len -1..1)
      bands: Number.isInteger(o?.bands) && o.bands >= 0 && o.bands < 64 ? o.bands : ({ '-1': 0b11, 1: 0b111110 })[o?.len] ?? 0,
      age: unit(o?.age, 0, 1, DEFAULT_POST_AGE), // fresh 0 .. any time 1
    };
  };
  // Three-way merge: what this tab changed since it last read (base -> mine)
  // goes on top of what is stored now (theirs), so tabs never undo each other.
  function mergeSaved(base, mine, theirs) {
    const list = (k, n) => {
      const b = new Set(base[k]);
      const m = new Set(mine[k]);
      const t = new Set(theirs[k]);
      return [...theirs[k].filter((x) => !(b.has(x) && !m.has(x))), ...mine[k].filter((x) => !b.has(x) && !t.has(x))].slice(-n);
    };
    const map = (k) => {
      const out = { ...theirs[k] };
      for (const key of new Set([...Object.keys(base[k]), ...Object.keys(mine[k])])) {
        if (mine[k][key] === base[k][key]) continue;
        if (key in mine[k]) out[key] = mine[k][key]; else delete out[key];
      }
      return out;
    };
    const locked = list('locked', 60);
    const preserveLocked = (key, levelKey, limit) => {
      const keep = theirs[key].filter((word) => theirs.locked.includes(word) && locked.includes(word));
      const values = list(key, limit).filter((word) => !keep.includes(word) &&
        !(theirs.locked.includes(word) && locked.includes(word)));
      const levels = map(levelKey);
      for (const word of keep) {
        if (Object.hasOwn(theirs[levelKey], word)) levels[word] = theirs[levelKey][word];
        else delete levels[word];
      }
      return [[...values.slice(Math.max(0, values.length + keep.length - limit)), ...keep], levels];
    };
    const [typed, levels] = preserveLocked('typed', 'levels', 40);
    const [lessWords, lessLevels] = preserveLocked('lessWords', 'lessLevels', 20);
    return savedShape({
      typed, lessWords, hidden: list('hidden', 500), locked, levels, lessLevels,
      hiddenNames: map('hiddenNames'),
      ...Object.fromEntries(['explore', 'bands', 'age'].map((k) => [k, mine[k] !== base[k] ? mine[k] : theirs[k]])),
    });
  }
  // A post's video length and size, for the engine's form tokens.
  const formOf = (media) => {
    const m = (media ?? []).find((x) => x?.type === 'video');
    return m ? { dur: +m.video_info?.duration_millis || 0, w: +m.original_info?.width || 0, h: +m.original_info?.height || 0 } : null;
  };
  // Inspect only public post operations. Chat and other private requests
  // pass through untouched even with a floating panel over the viewer.
  const GRAPHQL = /^(?:https:\/\/x\.com)?\/(?:i\/api\/)?graphql\/[\w-]+\/(?:Home(?:Latest)?Timeline|SearchTimeline|UserTweets(?:AndReplies)?|UserMedia|TweetDetail|TweetResultByRestId|CreateTweet|Bookmarks|Likes|ImmersiveMedia|immersiveTimelineQuery)\/?(?:[?#]|$)/i;
  const FEED_PAGE = /^(?:https:\/\/x\.com)?\/(?:i\/api\/)?graphql\/[\w-]+\/(?:ImmersiveMedia|immersiveTimelineQuery)\/?(?:[?#]|$)/i;
  const POOL_MAX = 600;
  const readJSON = (store, key) => { try { return JSON.parse(store.getItem(key) || 'null'); } catch { return null; } };
  const cleanList = (a, n) => (Array.isArray(a) ? a.filter((w) => typeof w === 'string' && w && w.length <= 40).slice(-n) : []);
  const profileName = (value) => typeof value === 'string' ? value.trim().slice(0, 32) : '';
  // Saved profiles: { name, choices, prev }. prev = the previously saved
  // choices: Revert goes back to them once, then has nothing left to revert.
  const savedProfiles = () => {
    const data = readJSON(localStorage, TASTE_PROFILES_KEY);
    if (!Array.isArray(data)) return [];
    return data.slice(0, TASTE_PROFILE_LIMIT)
      .filter((item) => profileName(item?.name) && item.choices && typeof item.choices === 'object')
      .map((item) => ({ name: profileName(item.name), choices: savedShape(item.choices), prev: item.prev && typeof item.prev === 'object' ? savedShape(item.prev) : null }));
  };
  const writeProfiles = (list) => {
    try { localStorage.setItem(TASTE_PROFILES_KEY, JSON.stringify(list.map(({ name, choices, prev }) => (prev ? { name, choices, prev } : { name, choices })))); return ''; }
    catch { return 'Couldn’t save profile'; }
  };
  // <presets> Starter profiles: directions to start from, More of tags that point Tailored at them
  // (its searches on X and its ranking). Applying one replaces More of, locked
  // tags too (the manager asks first), and keeps your Less words, hidden
  // creators and mix. Update keeps your own copy under the same name
  // (Revert goes back to the preset's tags); Remove brings the preset back.
  const findPreset = (name) => TASTE_PRESETS.find((p) => p.name.toLowerCase() === String(name).toLowerCase());
  // A preset over your current choices: its tags (first two strongest) replace
  // More of, locked ones included; locked Less words stay.
  function presetChoices(preset, base) {
    const typed = [...preset.typed];
    return savedShape({
      ...base, typed, explore: 0,
      levels: Object.fromEntries(preset.typed.map((w, i) => [w, i < 2 ? 8 : 6])),
      lessWords: base.lessWords.filter((w) => !typed.includes(w)),
      locked: base.locked.filter((w) => base.lessWords.includes(w) && !typed.includes(w)),
    });
  }
  // Locked More of tags a switch to these choices would drop.
  const locksLost = (base, to) => base.locked.filter((w) => base.typed.includes(w) && !to.typed.includes(w));
  // Taste branching: a new centre of gravity found through what links your
  // interests, not more of them. Your mix (saved More of tags at their level,
  // this session's learned tags on the same scale) lights up LINKS (the
  // threads beneath interests: rhythm, improvisation, technique, ...); each
  // direction below is a different set of subjects reached through some of
  // those threads. The best one is the direction whose threads your mix lights
  // most, less what it already shares with your mix (a branch is elsewhere).
  // Guitar, jazz and music production light rhythm, improvisation and
  // technique: "Improvised worlds" (freestyle dance, kinetic sculpture, ...).
  // Deterministic: what the preview shows is what you get. Applied, its four
  // tags lead, your strongest linked saved tag and locked tags stay lightly
  // (strength 3), and its discovery searches run once.
  const BRANCH = 'Taste branching';
  const BRANCH_LINKS = {
    rhythm: ['rhythm', 'music guitar drum piano jazz beat dance concert song bass dj hip-hop rap producer production synth band orchestra'],
    improv: ['improvisation', 'jazz freestyle jam improv comedy standup live street'],
    technique: ['creative technique', 'guitar piano painting drawing production animation design chef cooking woodworking photography'],
    speed: ['speed and precision', 'car supercar drift motorsport racing f1 aviation fighter jet esports speedrun bike motorcycle'],
    machines: ['how things work', 'engine car manufacturing cnc machining robot robotics factory aviation rocket technology gadget engineering automation'],
    making: ['making by hand', 'diy woodworking restoration welding baking craft sculpture building tool renovation'],
    curiosity: ['curiosity and discovery', 'science physics chemistry space astronomy telescope experiment biology engineering history'],
    motion: ['the body in motion', 'fitness gym workout calisthenics yoga running sport football basketball soccer tennis dance skate'],
    wild: ['the natural world', 'nature animal wildlife bird ocean mountain dog cat pet storm waterfall landscape'],
    timing: ['storytelling and timing', 'comedy sketch film movie animation meme prank funny gaming'],
    senses: ['craft and the senses', 'cooking food bbq street-food coffee recipe chef baking'],
    play: ['play and strategy', 'gaming gameplay chess puzzle esports indie game trailer'],
    visual: ['visual style', 'art design photography painting drawing fashion architecture'],
  };
  const BRANCH_DIRECTIONS = [
    ['Improvised worlds', 'People making something unexpected through movement, materials and live experimentation.', 'freestyle dance, kinetic sculpture, live painting, experimental animation', 'live painting performance; kinetic sculpture', 'improv rhythm technique'],
    ['Hands at work', 'Old trades up close: fire, glass, clay and leather shaped by hand.', 'blacksmithing, glassblowing, pottery wheel, leather craft', 'glassblowing process; blacksmith forging', 'making technique machines'],
    ['Edge of control', 'Athletes riding speed and balance where one mistake counts.', 'parkour, downhill skateboarding, freediving, wingsuit', 'parkour run; wingsuit flight', 'speed motion'],
    ['Tiny worlds', 'Miniatures, macro lenses and engineering at a small scale.', 'miniature building, macro photography, micro mechanics, diorama', 'miniature diorama build; macro insects', 'making curiosity visual'],
    ['Sound from anything', 'Music pulled out of objects, machines and places.', 'foley art, sound design, street percussion, found sound', 'foley artist; street drummer buckets', 'rhythm technique machines'],
    ['Nature engineers', 'How animals and plants solve hard problems.', 'animal behavior, biomimicry, bird nest building, ant colony', 'bird building nest; ant colony', 'wild curiosity machines'],
    ['Kitchen science', 'Food as chemistry: fermentation, heat and texture.', 'fermentation, molecular gastronomy, food science, chocolate tempering', 'fermentation at home; molecular gastronomy', 'senses curiosity technique'],
    ['Extreme places', 'Exploring oceans, caves, ice and volcanoes.', 'deep sea, cave diving, volcano, aurora', 'deep sea creatures; cave diving', 'curiosity wild speed'],
    ['Moves that tell stories', 'Dance, mime and physical comedy where timing is everything.', 'physical comedy, contemporary dance, mime, stunt choreography', 'physical comedy; stunt choreography', 'motion timing rhythm improv'],
    ['Machines reborn', 'Old tech brought back to life and explained.', 'vintage computers, mechanical watches, analog synths, engine rebuild', 'mechanical watch repair; vintage computer restoration', 'machines making technique'],
    ['Strategy and nerve', 'Games of skill where one decision changes everything.', 'chess, speedcubing, poker strategy, puzzle solving', 'speedcubing; chess blitz', 'play speed curiosity'],
    ['Things that fly', 'Flight without the airport: drones, kites, gliders and rockets.', 'fpv drone, paragliding, kitesurfing, model rockets', 'fpv drone flight; paragliding', 'speed machines wild'],
    ['Street canvas', 'Art made in public: murals, chalk and light.', 'street art, mural, chalk art, light painting', 'mural timelapse; light painting', 'visual improv technique'],
    ['Slow craft', 'Calm, careful making: calligraphy, bookbinding, embroidery.', 'calligraphy, bookbinding, embroidery, knitting', 'calligraphy; bookbinding', 'making technique visual'],
    ['Ride culture', 'Bikes, boards and the people who build and ride them.', 'bmx, mountain biking, custom motorcycles, surfing', 'bmx tricks; mountain biking', 'speed motion machines'],
    ['Behind the scenes', 'How films, games and shows get made.', 'practical effects, stop motion, filmmaking, game development', 'practical effects; stop motion', 'timing technique visual play'],
    ['Hidden cities', 'Architecture, city life and places most people never see.', 'architecture, urban exploration, abandoned places, city timelapse', 'urban exploration; abandoned places', 'visual curiosity'],
    ['Living wild', 'Bushcraft, off-grid builds and cooking outdoors.', 'bushcraft, off grid, wild camping, primitive technology', 'bushcraft; primitive technology', 'wild making senses'],
    ['Chain reactions', 'Marble runs, dominoes and clever contraptions.', 'rube goldberg, marble run, domino art, mechanical puzzle', 'rube goldberg machine; marble run', 'machines play making'],
    ['Animal athletes', 'Speed, agility and teamwork in the animal world.', 'dog agility, horse riding, sheepdog trial, cheetah', 'dog agility; sheepdog', 'wild motion speed'],
    // wide
    ['Big questions', 'Physics, philosophy and the edges of what we know.', 'quantum physics, cosmology, philosophy, consciousness', 'quantum physics explained; cosmology', 'curiosity timing'],
    ['How the world eats', 'Markets, farms and kitchens far from home.', 'street market, farming, regional cuisine, fishing boat', 'street market food; fishing boat life', 'senses wild'],
    ['Human feats', 'People doing things that should not be possible.', 'world record, free solo, memory champion, strongman', 'world record attempt; free solo climb', 'motion speed play'],
    ['Ancient echoes', 'Lost cities, old tools and the past dug back up.', 'archaeology, ancient history, lost civilization, ancient technology', 'archaeology dig; ancient technology', 'curiosity making visual'],
    ['Wild skies', 'Storm chasers, lightning and the sky at its loudest.', 'storm chasing, lightning, tornado, cloud timelapse', 'storm chasing; lightning slow motion', 'wild speed curiosity'],
    ['Almost the future', 'Prototypes, odd inventions and tech that is nearly here.', 'prototype, invention, exoskeleton, maglev', 'new invention prototype; exoskeleton', 'machines curiosity'],
    ['Wild sounds', 'Birds, whales and forests, recorded up close.', 'birdsong, whale song, field recording, nature sounds', 'field recording; whale song', 'rhythm wild'],
    // obscure
    ['Odd crafts', 'Hobbies you did not know existed.', 'competitive yoyo, sand art, lock picking, pen spinning', 'yoyo tricks; lock picking', 'technique play making'],
    ['Mushroom kingdom', 'Fungi, foraging and the network under the forest.', 'mushroom foraging, mycology, slime mold, lichen', 'mushroom foraging; slime mold', 'wild curiosity senses'],
    ['Slow gardens', 'Gardens grown with patience, often in miniature.', 'bonsai, terrarium, moss garden, kokedama', 'bonsai styling; terrarium build', 'making wild visual'],
    ['Living machines', 'Automata, clocks and machines that move as if alive.', 'automaton, clockwork, mechanical art, kinetic toy', 'automaton; clockwork mechanism', 'machines visual making'],
    ['Strange sports', 'Sports most people have never heard of.', 'sepak takraw, hurling, kabaddi, underwater hockey', 'sepak takraw; underwater hockey', 'motion play speed'],
    ['Forgotten tech', 'Machines from the past that still work.', 'steam engine, mechanical calculator, typewriter, telegraph', 'steam engine; mechanical calculator', 'machines curiosity making'],
    ['Colour hunters', 'Where colours come from: minerals, plants and labs.', 'natural dyes, pigment making, indigo dyeing, color theory', 'pigment making; natural dyes', 'visual technique curiosity'],
    ['Deep time', 'Fossils, rocks and a planet billions of years old.', 'fossils, geology, minerals, meteorites', 'fossil hunting; meteorite', 'curiosity wild'],
    ['Ropes and knots', 'Knots, rigging and rope work at sea and on rock.', 'knot tying, sailing, rigging, rock climbing', 'knot tying; sailing', 'making motion technique'],
    ['After dark', 'Places and life that wake up at night.', 'bioluminescence, astrophotography, night market, night fishing', 'bioluminescence; astrophotography', 'curiosity wild visual'],
    ['Talking hands', 'Cardistry, juggling, sleight of hand and sign language.', 'cardistry, juggling, sleight of hand, sign language', 'cardistry; juggling tricks', 'technique improv play'],
    ['Built fast, built big', 'Things built absurdly fast or absurdly big.', 'speed building, giant lego, house moving, tiny house', 'giant lego build; house moving', 'making machines'],
    ['Strange water', 'Ice, waves and water doing things it should not.', 'ice fishing, frozen lake, rogue wave, whirlpool', 'frozen lake sounds; rogue wave', 'wild curiosity speed'],
  ].map(([name, line, tags, searches, links]) => ({ name, line, tags: tags.split(', '), searches: searches.split('; '), links: links.split(' ') }));
  // The presets are the same directions, to start from: their tags replace More of.
  const TASTE_PRESETS = BRANCH_DIRECTIONS.map((d) => ({ name: d.name, typed: [...d.tags], line: d.line }));
  const stemWord = (w) => w.toLowerCase().replace(/(?<=\w{3})(?:es|s)$/, '');
  const tagWords = (t) => String(t).split(/[\s&/-]+/).map(stemWord).filter((w) => w.length > 2);
  const linkWords = Object.fromEntries(Object.entries(BRANCH_LINKS).map(([k, [, words]]) => [k, new Set(words.split(' ').flatMap(tagWords))]));
  // Your saved tags at their level, the session's learned tags (topTags: 1 = a Super Like) on the same scale.
  function branchMix(base, session = []) {
    const out = new Map(base.typed.map((w) => [w, base.levels[w] ?? 5]));
    for (const [w, v] of session) if (!base.lessWords.includes(w) && !out.has(w)) out.set(w, Math.min(10, Math.round(v * 5 * 10) / 10));
    return [...out].sort((x, y) => y[1] - x[1]);
  }
  const andList = (a) => (a.length > 2 ? `${a.slice(0, -1).join(', ')}, and ${a.at(-1)}` : a.join(a.some((x) => x.includes(' and ')) ? ', ' : ' and '));
  // The direction for this mix, skipping the ones in `tried` (all tried: start over).
  // The first is the best fit; Suggest other draws from the best five (`shuffle`, a 0..1 draw).
  function branchDirection(mix, tried = [], shuffle = null, stock = [], less = [], rand = Math.random) {
    const strength = {};
    const via = {}; // link -> your tags that lit it
    for (const [w, weight] of mix) {
      const words = tagWords(w);
      for (const [k, set] of Object.entries(linkWords)) {
        if (!words.some((x) => set.has(x))) continue;
        strength[k] = (strength[k] || 0) + weight;
        (via[k] ||= []).push(w);
      }
    }
    const mine = new Set(mix.flatMap(([w]) => tagWords(w)));
    const open = BRANCH_DIRECTIONS.filter((d) => !tried.includes(d.name));
    const pool = open.length ? open : BRANCH_DIRECTIONS;
    const allowed = (tag) => !less.some((word) => tagWords(word).some((w) => tagWords(tag).includes(w)));
    const supply = new Map();
    const support = (tag) => {
      if (!supply.has(tag)) supply.set(tag, stock.reduce((n, words) => n + Number(tagWords(tag).every((w) => words.has(w))), 0));
      return supply.get(tag);
    };
    const ranked = pool.filter((d) => d.tags.some(allowed)).map((d) => {
      const shared = d.tags.flatMap(tagWords).filter((x) => mine.has(x)).length;
      const affinity = d.links.reduce((sum, k) => sum + (strength[k] || 0), 0) - 6 * shared;
      const matches = d.tags.filter(allowed).reduce((sum, tag) => sum + Math.min(3, support(tag)), 0);
      return { d, matches, score: affinity + matches * 2 };
    }).sort((a, b) => b.score - a.score);
    if (!ranked.length) return null;
    const supported = ranked.filter((r) => r.matches > 0);
    const shortlist = (supported.length ? supported : ranked).slice(0, 5);
    const best = shortlist[shuffle == null ? 0 : Math.floor(shuffle * shortlist.length)].d;
    const neighbors = BRANCH_DIRECTIONS.filter((d) => d !== best && d.links.some((k) => best.links.includes(k)))
      .sort((a, b) => b.links.filter((k) => best.links.includes(k)).length - a.links.filter((k) => best.links.includes(k)).length);
    // Its hidden pool: its own tags, then those of directions it shares links with (up to 40).
    // Shuffled and drawn fresh for each suggestion: up to 7 distinct tags. Three of its own
    // lead (the preview shows those, so they match its name); all 7 apply on activation.
    const bank = [...new Set([...best.tags, ...neighbors.flatMap((d) => d.tags)])].filter(allowed).slice(0, 40);
    const mixed = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const own = mixed(bank.filter((t) => best.tags.includes(t)));
    const tags = [...own.slice(0, 3), ...mixed([...own.slice(3), ...bank.filter((t) => !best.tags.includes(t))])].slice(0, 7);
    const lit = best.links.filter((k) => strength[k] > 0).sort((a, b) => strength[b] - strength[a]).slice(0, 3);
    const from = [...new Set(lit.flatMap((k) => via[k]))].slice(0, 3);
    return {
      name: best.name, line: best.line, tags, searches: [...best.searches],
      connection: lit.length ? andList(lit.map((k) => BRANCH_LINKS[k][0])) : 'a fresh start', from,
      tried: open.length ? tried : [],
    };
  }
  // The branch as saved choices: its tags lead; your strongest linked saved tag
  // and your locked More of tags stay, lightly; Less words, hidden creators and
  // your mix stay as they are.
  function branchChoices(base, pick) {
    const anchor = pick.from.find((w) => base.typed.includes(w));
    const light = base.typed.filter((w) => (w === anchor || base.locked.includes(w)) && !pick.tags.includes(w));
    const typed = [...pick.tags, ...light];
    return savedShape({
      ...base, typed, explore: 0,
      levels: Object.fromEntries([...pick.tags.map((w, i) => [w, i < 2 ? 8 : 7]), ...light.map((w) => [w, 3])]),
      lessWords: base.lessWords.filter((w) => !typed.includes(w)),
      locked: base.locked.filter((w) => light.includes(w) || (base.lessWords.includes(w) && !typed.includes(w))),
    });
  }
  // </presets>
  let branchView = null; // session preview scoped to the active profile
  // Session layers and saved choices (docs/TAILORED.md, "What is kept"):
  //  - inferred evidence (Super Likes, Less on a topic, likes, watching, ...)
  //    lives in sessionStorage: kept on refresh and viewer exit, gone when the
  //    tab or browser closes (or after 6 h untouched);
  //  - typed tags, Less words and hidden creators are your choices and stay
  //    in localStorage until you remove them or clear Tailored data.
  function choiceStorage() {
    return readJSON(sessionStorage, BRANCH_KEY)?.v === 1 ? sessionStorage : localStorage;
  }
  function migratePersistentBranch() {
    const legacy = readJSON(localStorage, BRANCH_KEY);
    if (!legacy) return;
    if (readJSON(localStorage, TAILORED_KEY)?.profileName === BRANCH) {
      const previous = sessionStorage.getItem(BRANCH_SESSION_KEY);
      if (previous) {
        sessionStorage.setItem(SESSION_KEY, previous);
        sessionStorage.removeItem(BRANCH_SESSION_KEY);
      }
      if (legacy.original) localStorage.setItem(TAILORED_KEY, legacy.original);
      else localStorage.removeItem(TAILORED_KEY);
    }
    localStorage.removeItem(BRANCH_KEY);
  }
  const tailored = {
    ready: false,
    on: () => settings.feed === 'tailored',
    init() {
      if (this.ready) return this.ensureSession();
      this.ready = true;
      try { migratePersistentBranch(); } catch (e) { diag.ev('storage.write_failed', { key: 'session', err: e }); }
      const saved = readJSON(choiceStorage(), TAILORED_KEY);
      this.activeProfile = profileName(saved?.profileName);
      this.profileSwitch = saved?.profileSwitch ?? null;
      const sess = readJSON(sessionStorage, SESSION_KEY);
      if (this.activeProfile === BRANCH && sess?.at && Date.now() - sess.at >= SESSION_IDLE && this.leaveBranch()) return;
      const live = sess?.v === 2 && (sess.profileSwitch ?? null) === this.profileSwitch &&
        Date.now() - (+sess.at || 0) < SESSION_IDLE;
      this.lastActivity = live ? +sess.at : Date.now();
      this.profile = XVSProfile.fromJSON(live ? sess.profile : null);
      this.seeded = new Set(live && Array.isArray(sess.seeded) ? sess.seeded.map(String).slice(-3000) : []); // signals counted this session
      // 1.0.37 kept a lasting profile; only its explicit choices carry over
      const old = saved && saved.v !== 2;
      const choices = savedShape(old ? { typed: (saved.tags ?? []).filter((t) => Array.isArray(t) && t[3] === 99).map((t) => t[0]), hidden: saved.profile?.hidden } : saved);
      this.base = old ? savedShape(null) : choices; // as last read from storage (merge base)
      this.typed = [...choices.typed];
      this.levels = new Map(Object.entries(choices.levels));
      this.lessWords = [...choices.lessWords]; // kept out of searches
      this.lessLevels = new Map(Object.entries(choices.lessLevels));
      this.locked = [...choices.locked];
      for (const c of choices.hidden) this.profile.hidden.add(c);
      this.hiddenNames = { ...choices.hiddenNames }; // creator id -> @handle
      this.prefs = { explore: choices.explore, bands: choices.bands, age: choices.age };
      this.corpus = XVSFeatures.corpus();
      for (const w of this.typed) XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, seed: true, words: [w] });
      this.applyLevels();
      for (const w of this.lessWords) XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true, seed: true });
      this.session = XVSSession.create();
      this.pool = new Map(); // post id -> { rec, result, entry, handle, src }
      this.shown = new Set(); // ids already put into X's feed
      this.shownMedia = new Set(); // their videos: the same video reposted by another account is a repeat
      this.notes = new Map(); // Optional reply text, scoped to this session.
      this.likedMedia = new Set(); // videos you liked on X: not served again, reposts included
      this.recent = []; // records last put into the feed
      this.skipped = new Set();
      this.watching = null;
      this.served = 0; // slots filled this visit, so explore slots continue across pages
      this.longAt = 0;
      this.lenOut = false;
      this.dirty = false;
      this.stats = { received: 0, pages: 0, ranked: 0, relevantInPool: 0, relevantServed: 0 };
      this.why = new Map(); // post id -> 'x' (X's pick) | 'ranked'
      this.groups = null;
      this.communities = new Set(); // related Communities already searched this session
      this.planner = XVSDiscover.planner();
      this.auto = []; // auto search tags from the taste meter: [{ w, weight, since }]
      this.autoAt = 0;
      if (old) { diag.ev('storage.migrated', { key: 'tailored', from: Number.isFinite(saved.v) ? saved.v : 1, to: 2 }); this.save(); }
    },
    // ----- Saved choices, shared by every x.com tab -----
    choicesNow() {
      return savedShape({ typed: this.typed, levels: Object.fromEntries(this.levels), lessWords: this.lessWords, lessLevels: Object.fromEntries(this.lessLevels), locked: this.locked, hidden: [...this.profile.hidden], hiddenNames: this.hiddenNames, ...this.prefs });
    },
    saveProfile(name) {
      name = profileName(name);
      if (!name) return 'Enter a profile name';
      if (name.toLowerCase() === BRANCH.toLowerCase()) return 'That name is taken';
      if (this.ready && this.branchState()) return this.saveBranch(name).error; // saving never ends a branch
      this.init();
      this.syncSaved();
      const list = savedProfiles();
      const index = list.findIndex((item) => item.name.toLowerCase() === name.toLowerCase());
      if (index === -1 && list.length >= TASTE_PROFILE_LIMIT) return 'Profile limit reached';
      const preset = index === -1 ? findPreset(name) : null; // your own copy of a preset: Revert brings the preset back
      const before = index === -1 ? (preset ? presetChoices(preset, this.choicesNow()) : null) : list[index].choices;
      const saved = { name: list[index]?.name ?? preset?.name ?? name, choices: this.choicesNow(), prev: before };
      if (before && JSON.stringify(before) === JSON.stringify(saved.choices)) saved.prev = list[index]?.prev ?? null; // nothing changed: keep the undo
      list[index === -1 ? list.length : index] = saved;
      const error = writeProfiles(list);
      if (!error) this.markActive(saved.name);
      return error;
    },
    // Revert: back to the previously saved choices, once (then nothing to revert).
    revertProfile(name) {
      const list = savedProfiles();
      const entry = list.find((item) => item.name === name);
      if (!entry) return 'Profile no longer exists';
      if (!entry.prev) return 'Nothing to revert';
      entry.choices = entry.prev;
      entry.prev = null;
      const error = writeProfiles(list);
      if (!error && name === this.activeProfile && !this.applyProfile(name)) return 'Couldn’t apply profile';
      return error;
    },
    // The saved profile or preset this taste came from, by name (no session reset).
    markActive(name) {
      this.syncSaved();
      const stored = readJSON(choiceStorage(), TAILORED_KEY) ?? { v: 2, ...this.choicesNow() };
      try { choiceStorage().setItem(TAILORED_KEY, JSON.stringify({ ...stored, v: 2, profileName: name, profileSwitch: this.profileSwitch })); }
      catch { return; }
      this.activeProfile = name;
    },
    // Your profiles, then the presets you have no copy of.
    profileList() {
      const own = savedProfiles();
      return { own, presets: TASTE_PRESETS.filter((p) => !own.some((o) => o.name.toLowerCase() === p.name.toLowerCase())) };
    },
    // Has the taste moved on since the active profile was applied or saved?
    profileEdited() {
      const name = this.activeProfile;
      if (!name || !this.ready) return false;
      const now = this.choicesNow();
      if (name === BRANCH) return false; // a branch learns within itself
      const own = savedProfiles().find((item) => item.name === name);
      if (own) return JSON.stringify(own.choices) !== JSON.stringify(now);
      const preset = findPreset(name);
      if (!preset) return false;
      const want = presetChoices(preset, now);
      return JSON.stringify([want.typed, want.levels]) !== JSON.stringify([now.typed, now.levels]);
    },
    editProfile(from, to = '') {
      const list = savedProfiles();
      const index = list.findIndex((item) => item.name === from);
      if (index < 0) return 'Profile no longer exists';
      if (to && (to.toLowerCase() === BRANCH.toLowerCase() || list.some((item, i) => i !== index && item.name.toLowerCase() === to.toLowerCase()))) return 'That profile name is already in use';
      const previous = JSON.stringify(list);
      if (to) list[index].name = to;
      else list.splice(index, 1);
      const stored = readJSON(choiceStorage(), TAILORED_KEY);
      try {
        localStorage.setItem(TASTE_PROFILES_KEY, JSON.stringify(list));
        if (stored?.profileName === from) {
          try { choiceStorage().setItem(TAILORED_KEY, JSON.stringify({ ...stored, profileName: to })); }
          catch (error) { localStorage.setItem(TASTE_PROFILES_KEY, previous); throw error; }
        }
      } catch { return 'Couldn’t change profile'; }
      this.syncSaved();
      return '';
    },
    // Keep the preview stable for this profile until another direction is requested.
    branchPreview(another = false) {
      if (!this.ready) return null;
      const on = this.branchState();
      const v = branchView ?? readJSON(sessionStorage, BRANCH_KEY + ':preview');
      if (!another && on && (!v || v.owner !== this.profileSwitch)) return on;
      if (!another && v?.pick && v.owner === this.profileSwitch) return v.pick;
      const stock = [];
      const ids = new Set();
      for (const it of this.pool.values()) {
        if (!this.servable(it) || this.profile.hidden.has(it.rec.creator)) continue;
        const key = it.media[0] ?? it.rec.id;
        if (ids.has(key)) continue;
        ids.add(key);
        stock.push(new Set(tagWords(it.src.text)));
      }
      const tried = another ? [...(v?.pick?.tried ?? []), v?.pick?.name, on?.name].filter(Boolean) : [];
      const pick = branchDirection(branchMix(this.choicesNow(), this.topTags(12)), tried, another ? Math.random() : null, stock, this.lessWords);
      if (pick) {
        branchView = { pick, owner: this.profileSwitch };
        try { sessionStorage.setItem(BRANCH_KEY + ':preview', JSON.stringify(branchView)); }
        catch { diag.ev('storage.write_failed', { key: 'branch' }); }
      }
      return pick ?? on;
    },
    // The branch active in this tab, or null.
    branchState() {
      const b = readJSON(sessionStorage, BRANCH_KEY);
      if (b?.v !== 1) return null;
      if (this.ready && this.activeProfile !== BRANCH) {
        try { sessionStorage.removeItem(BRANCH_KEY); sessionStorage.removeItem(TAILORED_KEY); sessionStorage.removeItem(BRANCH_SESSION_KEY); } catch { /* storage unavailable */ }
        return null;
      }
      return b;
    },
    // Try this branch: your saved choices (and this tab's session) are put
    // aside untouched; the branch starts its own session.
    applyBranch() {
      this.init();
      this.syncSaved();
      if (!this.on()) return null;
      const pick = this.branchPreview();
      if (!pick) return null;
      const inventory = [...this.pool.values()];
      if (this.branchState() && !this.leaveBranch()) return null;
      this.save(); // this tab's session as it is now
      let session = null;
      try { session = sessionStorage.getItem(SESSION_KEY); } catch { /* storage unavailable */ }
      const choices = branchChoices(this.choicesNow(), pick);
      try {
        sessionStorage.setItem(BRANCH_KEY, JSON.stringify({ v: 1, name: pick.name, line: pick.line, tags: pick.tags, searches: pick.searches, connection: pick.connection, from: pick.from }));
        choiceStorage().setItem(TAILORED_KEY, JSON.stringify({ v: 2, ...choices, profileName: BRANCH, profileSwitch: crypto.randomUUID() }));
      } catch {
        try { sessionStorage.removeItem(BRANCH_KEY); } catch { /* storage unavailable */ }
        return null;
      }
      try { if (session) sessionStorage.setItem(BRANCH_SESSION_KEY, session); } catch { /* no room: your saved choices still come back */ }
      this.forget(true);
      for (const item of inventory) this.add(item.result, item.entry);
      this.branchExhausted = false;
      this.replayAllowed = false;
      this.replayQueue = new Set();
      branchView = null;
      for (const q of pick.searches) xSearch.forTopic(q, `branch:${q}`, true);
      return pick;
    },
    // Return to original taste: your saved choices and this tab's session as
    // they were, without anything the branch learned or changed.
    leaveBranch() {
      const b = this.branchState();
      if (!b) return false;
      let session = null;
      try { session = sessionStorage.getItem(BRANCH_SESSION_KEY); } catch { /* storage unavailable */ }
      try {
        sessionStorage.removeItem(TAILORED_KEY);
        sessionStorage.removeItem(BRANCH_KEY);
      } catch { return false; }
      try {
        sessionStorage.removeItem(BRANCH_SESSION_KEY);
        if (session) sessionStorage.setItem(SESSION_KEY, session);
        else sessionStorage.removeItem(SESSION_KEY);
      } catch { /* storage unavailable */ }
      this.replayAllowed = this.branchExhausted = false;
      this.forget(true, true);
      return true;
    },
    // Save as Taste profile: the branch's own choices (tags and settings, never
    // what the session inferred) under a name of their own; your original and
    // the active taste stay as they are.
    saveBranch(name = '') {
      this.init();
      const b = this.branchState();
      const pick = this.branchPreview();
      if (!pick) return { error: 'Nothing to save' };
      const choices = b?.name === pick.name && b.tags.join('|') === pick.tags.join('|') ? this.choicesNow() : branchChoices(this.choicesNow(), pick);
      const list = savedProfiles();
      const want = profileName(name) || pick.name;
      const index = list.findIndex((item) => item.name.toLowerCase() === want.toLowerCase());
      let to = want;
      if (!name) for (let i = 2; list.some((item) => item.name.toLowerCase() === to.toLowerCase()); i++) to = `${want} ${i}`;
      if ((name ? index === -1 : true) && list.length >= TASTE_PROFILE_LIMIT) return { error: 'Profile limit reached' };
      if (name && index !== -1) list[index] = { name: list[index].name, choices, prev: list[index].choices };
      else list.push({ name: to, choices });
      return { error: writeProfiles(list), name: to };
    },
    // Locked More of tags that switching to this profile would replace (asked first).
    locksLost(name) {
      if (!this.ready) return [];
      if (this.branchState()) return []; // from a branch, a switch starts from your original taste
      const now = this.choicesNow();
      const preset = findPreset(name);
      const own = savedProfiles().find((item) => item.name === name);
      const to = own?.choices ?? (preset ? presetChoices(preset, now) : null);
      return to ? locksLost(now, to) : [];
    },
    applyProfile(name) {
      this.init();
      if (this.branchState() && !this.leaveBranch()) return false; // a switch from a branch starts from your original taste
      this.syncSaved();
      const preset = findPreset(name);
      const entry = savedProfiles().find((item) => item.name === name) ??
        (preset && preset.name === name ? { name, choices: presetChoices(preset, this.choicesNow()) } : null);
      if (!entry || !this.on()) return false;
      try {
        choiceStorage().setItem(TAILORED_KEY, JSON.stringify({
          v: 2, ...entry.choices, profileName: entry.name, profileSwitch: crypto.randomUUID(),
        }));
      } catch { return false; }
      this.forget(true);
      return true;
    },
    // Merge this tab's changes into storage, then take on the other tabs' changes.
    syncSaved() {
      if (!this.ready) return;
      const stored = readJSON(choiceStorage(), TAILORED_KEY);
      if ((stored?.profileSwitch ?? null) !== this.profileSwitch) { this.forget(true); return; }
      this.activeProfile = profileName(stored?.profileName);
      const theirs = savedShape(stored);
      const merged = mergeSaved(this.base, this.choicesNow(), theirs);
      if (JSON.stringify(merged) !== JSON.stringify(theirs)) {
        try {
          choiceStorage().setItem(TAILORED_KEY, JSON.stringify({
            v: 2, ...merged, profileName: this.activeProfile, profileSwitch: this.profileSwitch,
          }));
        } catch { /* storage unavailable */ }
      }
      this.base = merged;
      this.applySaved(merged);
    },
    // Bring the engine in line with saved choices (another tab's edits included).
    applySaved(c) {
      const gone = (a, b) => a.filter((x) => !b.includes(x));
      for (const w of gone(this.typed, c.typed)) { XVSProfile.remove(this.profile, `tag:${w}`); xSearch.drop(`tag:${w}`); }
      for (const w of gone(this.lessWords, c.lessWords)) XVSProfile.remove(this.profile, `tag:${w}`);
      for (const w of gone(c.typed, this.typed)) XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, seed: true, words: [w] });
      for (const w of gone(c.lessWords, this.lessWords)) XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true, seed: true });
      const hidden = [...this.profile.hidden];
      if (gone(c.hidden, hidden).length || gone(c.lessWords, this.lessWords).length || gone(this.typed, c.typed).length) xSearch.drop('auto');
      for (const id of gone(hidden, c.hidden)) XVSProfile.unhide(this.profile, id);
      for (const id of gone(c.hidden, hidden)) XVSProfile.feedback(this.profile, { creator: id }, 'less-creator', this.corpus);
      this.typed = [...c.typed]; // copies: never share arrays with the merge base
      this.lessWords = [...c.lessWords];
      this.levels = new Map(Object.entries(c.levels));
      this.lessLevels = new Map(Object.entries(c.lessLevels));
      this.locked = [...c.locked];
      this.hiddenNames = { ...c.hiddenNames };
      this.prefs = { explore: c.explore, bands: c.bands, age: c.age };
      this.applyLevels();
    },
    // Swipes taken on the branch this tab (Branch your taste steers by itself until 10).
    branchCount() {
      if (this.activeProfile !== BRANCH) return null;
      const state = readJSON(sessionStorage, BRANCH_KEY + ':progress');
      return state?.owner === this.profileSwitch ? state.count : 0;
    },
    // The branch steers: Only your list, Mostly your taste after 5 swipes; at 10
    // (Some surprises) the scale is yours again.
    branchLocked() { const n = this.branchCount(); return n != null && n < 10; },
    steering() {
      if (!this.branchLocked()) return this.prefs.explore;
      return this.branchCount() >= 5 ? 0.25 : 0;
    },
    // Familiar <-> New, Length, Age (Algorithm manager).
    setPref(k, v) {
      this.init();
      this.prefs = savedShape({ ...this.prefs, [k]: v });
      this.prefs = { explore: this.prefs.explore, bands: this.prefs.bands, age: this.prefs.age };
      if (!(this.prefs.bands & LONG_BANDS)) xSearch.drop('long'); else if (k === 'bands') { this.longAt = 0; this.huntLong(); }
      if (k === 'explore' && this.prefs.explore === 0) { this.autoAt = 0; this.autoSearch(); } // Your taste's own list fills from your searches
      this.save();
    },
    // Long-video search (beta), at most every 5 min while 10-30 min or 30+ min
    // is picked and few such clips are waiting.
    huntLong() {
      if (!(this.prefs.bands & LONG_BANDS) || Date.now() - (this.longAt || 0) < 3e5) return;
      this.longAt = Date.now();
      const tags = this.topTags(3).map(([w]) => (w.includes(' ') ? `"${w}"` : w));
      xSearch.drop('long');
      xSearch.forTopic(`${tags.length ? `(${tags.join(' OR ')}) ` : ''}(${LONG_WORDS}) filter:videos`, 'long', false, 0.8);
    },
    // Start this tab's session over now; saved choices stay.
    resetSession() {
      this.init();
      this.lastActivity = 0;
      this.ensureSession();
    },
    // Why the clip on screen is here: the tags it matches (an array, shown as
    // More of chips), else a line in plain words.
    reason(id) {
      if (!this.ready || !id) return '';
      const why = this.why.get(id);
      if (why === 'x') return 'Picked by {X} to keep things fresh'; // {X}: X's logo in the Taste box
      const it = this.pool.get(id);
      const mine = new Set(this.topTags(32).map(([w]) => w));
      const hits = [...new Set(this.tagWords(it?.src).map((w) => w.replace(/^#/, '')))].filter((w) => mine.has(w)).slice(0, 3);
      if (hits.length) return hits;
      if (why === 'ranked' && it && this.groups) {
        const s = XVSRank.score(XVSRank.context(this.profile, this.corpus, Date.now(), 12, undefined, { bands: effectiveBands(this.prefs.bands), age: this.prefs.age }, this.groups), it.rec);
        if (s.creatorTopic > s.direct && s.creatorTopic >= s.communityTopic) return 'This creator often posts what you like';
        if (s.communityTopic > s.direct) return 'Its Community often posts what you like';
      }
      if (why === 'replay') return 'From your list again, while searching for more';
      if (why === 'ranked') return 'Matches your preferences';
      if (this.stats.ranked) return 'Already in the viewer queue';
      if (this.branchExhausted) return 'No matches for this profile yet';
      if (this.failed) return 'Couldn’t rank the last page from X';
      if (this.stats.received) return 'No eligible clips on the latest page';
      return 'From X’s existing queue';
    },
    // Expire an open tab too, preserving saved choices and server wait times.
    ensureSession() {
      if (!this.ready || Date.now() - this.lastActivity < SESSION_IDLE) return;
      if (this.activeProfile === BRANCH && this.leaveBranch()) return;
      const hidden = this.profile.hidden;
      this.planner = XVSDiscover.planner();
      this.auto = [];
      this.autoAt = 0;
      this.profile = XVSProfile.create();
      this.profile.hidden = hidden;
      for (const w of this.typed) XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, seed: true, words: [w] });
      this.applyLevels();
      for (const w of this.lessWords) XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true, seed: true });
      this.session = XVSSession.create();
      this.seeded.clear();
      this.watching = null;
      this.skipped.clear();
      this.recent = [];
      for (const e of [...xSearch.d.queue]) for (const owner of [...e.owners]) xSearch.drop(owner);
      this.lastActivity = Date.now();
      this.save();
    },
    save() {
      this.ensureSession();
      this.syncSaved();
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ v: 2, profileSwitch: this.profileSwitch, at: this.lastActivity, profile: XVSProfile.toJSON(this.profile), seeded: [...this.seeded].slice(-3000) }));
      } catch (e) { diag.ev('storage.write_failed', { key: 'session', err: e }); }
      try { ui.refreshTaste(); } catch { /* the UI isn't built yet (posts seeded at start) */ }
    },
    // Other tabs react to removal of the saved choices. Named profiles and
    // X's rate limit survive a reset.
    clear() {
      let local, session;
      try { local = localStorage; session = sessionStorage; }
      catch { return false; } // The browser can block access to the storage objects themselves.
      this.init();
      this.syncSaved();
      let cleared = true;
      const remove = (store, key, category) => {
        try { store.removeItem(key); }
        catch {
          cleared = false;
          diag.ev('storage.write_failed', { key: category });
        }
      };
      remove(local, TAILORED_KEY, 'tailored');
      remove(local, GATE_KEY, 'gate');
      for (const key of [BRANCH_KEY, TAILORED_KEY, BRANCH_SESSION_KEY, BRANCH_KEY + ':preview', BRANCH_KEY + ':progress']) {
        remove(session, key, 'branch');
      }
      remove(session, SESSION_KEY, 'session');
      branchView = null;
      this.replayAllowed = this.branchExhausted = false;
      this.forget(false, true); // Reload what remains without attempting a second session deletion.
      return cleared;
    },
    forget(keepQueue = false, keepSession = false) {
      const { shown, shownMedia, why } = this;
      if (!keepSession) try { sessionStorage.removeItem(SESSION_KEY); } catch { /* storage unavailable */ }
      const { last, blockedUntil } = xSearch.d;
      xSearch.reset();
      xSearch.gateIn();
      if (blockedUntil > xSearch.d.blockedUntil) {
        xSearch.d.blockedUntil = blockedUntil;
        xSearch.d.last = Math.max(xSearch.d.last, last);
        xSearch.gateOut();
      }
      this.ready = false;
      this.init();
      // The browser already has these clips queued. Keep their repeat and source
      // labels while discarding the previous profile's candidate pool and evidence.
      if (keepQueue && shown) Object.assign(this, { shown, shownMedia, why });
      try { ui.refreshTaste(); } catch { /* the UI isn't built yet */ }
    },
    failed: false,
    fail(e) {
      diag.ev('tailored.fallback', { err: e });
      if (this.failed) return;
      this.failed = true;
      toast('Tailored: X’s feed changed, playing X’s order', e?.message ?? String(e));
    },
    // A GraphQL tweet result -> engine post, or null when it has no video.
    post(result) {
      const t = result?.__typename === 'TweetWithVisibilityResults' ? result.tweet : result;
      const l = t?.legacy;
      if (!t?.rest_id || !l || !(l.extended_entities?.media ?? []).some((m) => m?.type === 'video')) return null;
      // A repost carries its original's video, but X's viewer can't play it as a slide of its
      // own (its comments open, the video stays blank). The original is collected on its own.
      if (t.retweeted_status_result || t.retweeted_status_id_str || l.retweeted_status_result || l.retweeted_status_id_str) return null;
      const u = t.core?.user_results?.result;
      return {
        id: t.rest_id,
        creator: u?.rest_id ?? l.user_id_str ?? '',
        handle: u?.core?.screen_name ?? u?.legacy?.screen_name ?? '',
        text: t.note_tweet?.note_tweet_results?.result?.text ?? l.full_text ?? '',
        hashtags: (l.entities?.hashtags ?? []).map((h) => h?.text).filter(Boolean),
        mentions: (l.entities?.user_mentions ?? []).map((m) => m?.screen_name).filter(Boolean),
        bio: u?.legacy?.description ?? u?.profile_bio?.description ?? '',
        lang: l.lang ?? '',
        createdAt: Date.parse(l.created_at) || 0,
        liked: !!l.favorited,
        bookmarked: !!l.bookmarked,
        reposted: !!l.retweeted,
        form: formOf(l.extended_entities?.media),
        // social context and engagement (reco/features.js): learned and ranked on
        follows: !!(u?.relationship_perspectives?.following ?? u?.legacy?.following),
        community: String(t.community_results?.result?.rest_id ?? t.author_community_relationship?.community_results?.result?.rest_id ?? ''),
        likes: +l.favorite_count || 0, reposts: (+l.retweet_count || 0) + (+l.quote_count || 0), replies: +l.reply_count || 0,
      };
    },
    indexClip(it) {
      XVSSession.index(this.session, it.rec, it.src, SEARCH_STOP, this.pool);
      if (this.pool.size > POOL_MAX) {
        XVSSession.trim(this.pool, POOL_MAX, this.profile, this.corpus, this.watching?.id,
          item => repeats.viewTime(item));
      }
    },
    neighbors(tags) {
      if (!tags.length) return [];
      const blocked = new Set(this.lessWords.flatMap(w => [w, ...XVSFeatures.words(w)]));
      return XVSSession.related(this.session, tags.slice(0, 3), this.profile.hidden, w =>
        blocked.has(w) || this.profile.muted.has(XVSFeatures.hash(w) & (XVSFeatures.DIM - 1)));
    },
    inferGroups() {
      this.groups = XVSInfer.build([...this.pool.values()].map(it => it.rec), this.corpus, this.profile.hidden);
      return this.groups;
    },
    adjustment(swipe = false) {
      const tags = this.topTags(3).map(([w]) => w);
      const w = this.watching;
      // A cached forward swipe selects its target before the old clip finishes.
      const j = w && XVSSession.judge(this.session, w, swipe ? 'swipe' : 'exit');
      const preview = j && { id: w.id, value: j.kind === 'skip' ? -1 : j.scale };
      return XVSSession.context(this.session, this.profile, this.neighbors(tags), preview);
    },
    add(result, entry) {
      const p = this.post(result);
      if (!p) return null;
      let item = this.pool.get(p.id);
      const incoming = !item?.result;
      const confirmedLike = item?.confirmedLike;
      if (confirmedLike != null) p.liked = confirmedLike;
      if (incoming) {
        // A visible post can reach the player before its full feed result.
        // Replace its partial features without counting the post twice.
        const rec = XVSFeatures.extract(p);
        XVSFeatures.addToCorpus(this.corpus, rec, item?.initialSlots);
        if (item) this.pool.delete(p.id);
        item = { rec, result, entry: null, handle: p.handle || item?.handle || '', src: { text: p.text, hashtags: p.hashtags }, media: this.mediaOf(result), confirmedLike, liked: p.liked || !!item?.liked, post: p };
        this.pool.set(p.id, item);
        if (this.notes.has(p.id)) this.enrich(p.id);
      } else if (entry) { this.pool.delete(p.id); this.pool.set(p.id, item); } // on this page again: newest, so the page's own adds never evict it
      if (incoming || !this.session.library.has(p.id)) this.indexClip(item);
      if (entry) item.entry = entry;
      if (p.liked) { item.liked = true; for (const m of item.media) this.likedMedia.add(m); }
      // posts you already liked, bookmarked or reposted on X count, once per session
      for (const [on, kind] of [[p.liked, 'like'], [p.bookmarked, 'bookmark'], [p.reposted, 'repost']]) {
        if (on && this.mark(kind, p.id)) {
          XVSProfile.feedback(this.profile, item.rec, kind, this.corpus, { words: this.tagWords(item.src) });
          this.dirty = true;
        }
      }
      return item;
    },
    // A post's video ids, and a reposted original's (the same video posted again keeps its id).
    mediaOf(result) {
      const r = result?.tweet ?? result;
      const orig = (r?.legacy?.retweeted_status_result ?? r?.retweeted_status_result)?.result;
      return [r, orig?.tweet ?? orig].flatMap((x) => x?.legacy?.extended_entities?.media ?? x?.extended_entities?.media ?? x?.entities?.media ?? []).filter((m) => m?.type === 'video').map((m) => String(m.id_str ?? m.media_key ?? '')).filter(Boolean);
    },
    // Only actual results of our search qualify for Your taste's own list.
    captureSearch(rows) {
      this.init();
      const fresh = [];
      const media = new Set();
      const own = this.steering() === 0;
      // A new post ID can point to a video already available from another page.
      for (const item of this.pool.values()) {
        if (!item.result || (own && !item.mine) || this.profile.hidden.has(item.rec.creator) || !this.servable(item)) continue;
        for (const key of item.media) media.add(key);
      }
      for (const row of rows) {
        const id = (row?.tweet ?? row)?.rest_id;
        const previous = this.pool.get(id);
        const added = !previous?.result || (own && !previous.mine);
        const item = this.add(row);
        if (!item) continue;
        item.mine = true;
        if (!added || this.profile.hidden.has(item.rec.creator) || !this.servable(item) ||
            item.media.some(key => media.has(key))) continue;
        for (const key of item.media) media.add(key);
        fresh.push(item.rec.id);
      }
      if (this.dirty) { this.dirty = false; this.save(); }
      return fresh;
    },
    // Exclude shown posts, repeat media and videos already liked on X.
    servable(it) { return !!it.result && !repeats.viewTime(it) && !this.shown.has(it.rec.id) && !it.liked && !it.media.some((m) => this.shownMedia.has(m) || this.likedMedia.has(m)); },
    // Any other GraphQL response: collect its video posts.
    capture(json) {
      this.init();
      // A reply you posted (X's CreateTweet answer): weighs like a repost on the post you answered.
      const made = json?.data?.create_tweet?.tweet_results?.result;
      const to = (made?.tweet ?? made)?.legacy?.in_reply_to_status_id_str;
      if (to) this.replied(String(to), (made?.tweet ?? made)?.legacy?.full_text);
      const walk = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 40) return;
        if (o.__typename === 'Tweet' && o.rest_id && o.legacy) this.add(o);
        for (const k in o) walk(o[k], depth + 1);
      };
      walk(json, 0);
      if (this.dirty) { this.dirty = false; this.save(); }
    },
    inventory(pin, intensity, branch) {
      const own = intensity === 0;
      const direction = branch && BRANCH_DIRECTIONS.find((d) => d.name === branch.name);
      const theme = direction ? new Set(direction.links.flatMap((k) => [...linkWords[k]])) : null;
      const nextSlot = this.served + 1;
      const eligible = (it) => {
        if (!it.result || it.rec.id === pin || it.liked || this.profile.hidden.has(it.rec.creator) || it.media.some((k) => this.likedMedia.has(k))) return false;
        if (!branch) return !own || it.mine;
        const words = new Set(tagWords(it.src.text));
        if (branch.tags.some((tag) => tagWords(tag).every((w) => words.has(w)))) return true;
        if (own) return it.mine;
        if (it.mine) return true;
        if (nextSlot % 3 === 0 && theme && [...words].some((w) => theme.has(w))) return true;
        return intensity >= 0.5 && nextSlot % exploreOpts(0.5).exploreEvery === 0;
      };
      return [...this.pool.values()].filter(eligible);
    },
    // Already loaded clips can still be ranked when X serves a cached viewer.
    cachedPick(id) {
      const intensity = this.steering();
      const own = intensity === 0;
      if (!own && !this.profile.feedbacks && !this.profile.likes) return null;
      const branch = this.activeProfile === BRANCH && this.branchState();
      const available = this.inventory(id, intensity, branch).filter(it =>
        this.servable(it) && /^\d+$/.test(it.rec.id) && /^\w{1,15}$/.test(it.handle));
      const bands = effectiveBands(this.prefs.bands);
      const { recs } = XVSRank.byLength(available.map(it => it.rec), bands);
      if (!recs.length) return null;
      const { order } = XVSCompose.compose({
        candidates: recs, recent: this.recent, shown: this.shown, profile: this.profile, corpus: this.corpus,
        now: Date.now(), pageSize: recs.length, slots: 1, offset: this.served,
        adjust: this.adjustment(true), opts: { ...XVSCompose.OPTS, ...exploreOpts(intensity), own },
        prefs: { bands, age: this.prefs.age }, groups: this.inferGroups(),
      });
      return this.pool.get(order[0]?.id);
    },
    // A feed page: rank its posts with the pool, drop hidden creators, and
    // give the chosen posts the page's sortIndex values in our order (X plays
    // a page by sortIndex).
    rewrite(json, pageOnly = null) {
      unrepost(json);
      this.init();
      this.stats.received++;
      const pin = location.pathname.match(statusPath)?.[2];
      if (pin) this.shown.add(pin);
      const lists = [];
      const find = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 12) return;
        if (Array.isArray(o.entries) && o.entries.some((e) => e?.entryId)) lists.push(o.entries);
        for (const k in o) if (k !== 'entries') find(o[k], depth + 1);
      };
      find(json, 0);
      // Some pages already arrive in playback order without numeric sort keys.
      const bigDesc = (a, b) => Number(BigInt(b.sortIndex) - BigInt(a.sortIndex));
      for (const entries of lists) {
        const page = [];
        for (const e of entries) {
          if (!/^tweet-\d+$/.test(e?.entryId ?? '') || e.entryId === `tweet-${pin}`) continue;
          const item = this.add(e.content?.itemContent?.tweet_results?.result, e);
          if (item) page.push(e);
        }
        if (!page.length) continue;
        if (page.every(e => /^\d+$/.test(e.sortIndex))) page.sort(bigDesc);
        const vals = page.map((e) => e.sortIndex);
        const template = JSON.parse(JSON.stringify(page[0]));
        for (const item of this.pool.values()) item.rec.xRank = Infinity;
        page.forEach((e, i) => { this.pool.get(e.entryId.slice(6)).rec.xRank = i; });
        // Your taste, far stop: only clips your own searches found, never X's picks.
        // When they run out, your earlier finds come back shuffled while searching continues.
        const intensity = this.steering();
        const own = intensity === 0;
        const branch = this.activeProfile === BRANCH && this.branchState();
        const inventory = this.inventory(pin, intensity, branch).filter(it => !pageOnly || pageOnly.has(it.rec.id));
        const replayItems = (own || branch) ? inventory.filter((it) => repeats.viewTime(it) > 0 &&
          XVSRank.fitsLength(it.rec.dur, effectiveBands(this.prefs.bands))) : [];
        replayItems.sort((a, b) => repeats.viewTime(a) - repeats.viewTime(b));
        this.replayItem = replayItems[0] ?? null;
        let servable = inventory.filter((it) => this.servable(it)).map((it) => it.rec);
        let replay = false;
        if (!servable.length && (own || branch) && this.replayAllowed) {
          servable = replayItems.filter((it) => !this.replayQueue?.has(it.rec.id)).slice(0, 1).map((it) => it.rec);
          if (servable.length) this.replayQueue?.add(servable[0].id);
          replay = servable.length > 0;
          // Explicit replay stays enabled until the branch changes.
        }
        if (own || branch) {
          const exhausted = !servable.length;
          if (exhausted && !this.branchExhausted) toast('No matches · Try another direction', '', 'tailored');
          this.branchExhausted = exhausted;
        }
        if (!servable.length) {
          // Never fall through to X's original page of excluded clips.
          for (const e of page) entries.splice(entries.indexOf(e), 1);
          continue;
        }
        // Clip length: only the lengths you chose; when none is left, only the
        // nearest length that has clips (never any length), and you are told once.
        const { recs: candidates, nearest } = XVSRank.byLength(servable, effectiveBands(this.prefs.bands));
        if (nearest && !this.lenOut) toast('Reassessing', '', 'brain');
        this.lenOut = nearest;
        if (nearest || candidates.filter((r) => r.dur >= 6e5).length < 3) this.huntLong();
        // what creators and Communities usually post, from their clips in the pool (reco/infer.js)
        const groups = this.inferGroups();
        // Give the viewer adjacent ranked clips even on a strict taste profile.
        const slots = Math.min(page.length, SHORT_PAGE);
        const composeAt = performance.now();
        const { order, explore } = XVSCompose.compose({
          candidates, recent: this.recent, shown: replay ? new Set() : this.shown, profile: this.profile, corpus: this.corpus,
          now: Date.now(), pageSize: page.length, slots, offset: this.served, mediaOf: (rec) => this.pool.get(rec.id)?.media ?? [],
          adjust: this.adjustment(), opts: { ...XVSCompose.OPTS, ...exploreOpts(intensity), own }, prefs: { bands: effectiveBands(this.prefs.bands), age: this.prefs.age }, groups,
        });
        const composeMs = performance.now() - composeAt;
        this.failed = false;
        this.searchCommunity(groups);
        order.forEach((r, i) => this.why.set(r.id, explore?.[i] ? 'x' : replay ? 'replay' : 'ranked'));
        if (this.why.size > 600) this.why = new Map([...this.why].slice(-300));
        // Scarcity vs ranking: how many close matches the pool held, and how
        // many of them were served (counts only, no post text or ids).
        const ctx = XVSRank.context(this.profile, this.corpus, Date.now(), page.length);
        const close = (r) => XVSRank.score(ctx, r).sim >= 0.3;
        const inPool = ctx.nLiked ? candidates.filter(close).length : 0;
        const served = ctx.nLiked ? order.filter(close).length : 0;
        this.stats.pages++;
        this.stats.ranked += order.length;
        this.stats.relevantInPool = inPool;
        this.stats.relevantServed += served;
        // why pool clips were not candidates (counts by category)
        const out = { shown: 0, liked: 0, repeatMedia: 0, notOwn: 0 };
        for (const it of this.pool.values()) {
          if (this.shown.has(it.rec.id)) out.shown++;
          else if (it.liked) out.liked++;
          else if ((it.media ?? []).some((m) => this.shownMedia.has(m) || this.likedMedia.has(m))) out.repeatMedia++;
          else if (own && !it.mine) out.notOwn++;
        }
        const picks = order.map((r, i) => (explore?.[i] ? 'x' : replay ? 'replay' : 'ranked'));
        diag.ev('tailored.compose', {
          fromX: page.length, fromCache: order.filter((r) => !Number.isFinite(r.xRank)).length, pool: this.pool.size, servable: servable.length, ...out,
          indexed: this.session.library.size, evaluated: this.session.observations.size,
          lengthOut: servable.length - candidates.length, closeInPool: inPool, closeServed: served, slots: order.length,
          xPicks: picks.filter((k) => k === 'x').length, ranked: picks.filter((k) => k === 'ranked').length, replayed: picks.filter((k) => k === 'replay').length,
          explicit: this.profile.feedbacks, passive: this.profile.likes, own, ms: composeMs,
        });
        const pageSlots = new Set(page);
        const ranked = [];
        order.forEach((rec, i) => {
          const it = this.pool.get(rec.id);
          const e = it.entry ? { ...it.entry } : {
            ...template,
            entryId: `tweet-${rec.id}`,
            content: { ...template.content, itemContent: { ...template.content.itemContent, tweet_results: { result: it.result } } },
          };
          e.sortIndex = vals[i];
          ranked.push(e);
          this.shown.add(rec.id);
          for (const m of it.media ?? []) this.shownMedia.add(m);
          this.recent.push(rec);
          this.served++;
        });
        let next = 0;
        const ordered = entries.flatMap(e => pageSlots.has(e) ? (next < ranked.length ? [ranked[next++]] : []) : [e]);
        entries.splice(0, entries.length, ...ordered);
        this.recent = this.recent.slice(-20);
        for (const set of [this.shown, this.shownMedia]) {
          while (set.size > 5000) set.delete(set.values().next().value);
        }
      }
      queueMicrotask(() => ui.refreshTaste());
      if (!onboard.blocking()) { this.autoSearch(); xSearch.refill(); } // no discovery behind the onboarding chooser or tour
      if (this.dirty) { this.dirty = false; this.save(); }
      return json;
    },
    // The post on screen, from the pool or X's state.
    current() {
      if (progress.moving && !progress.moving.done) return null;
      this.init();
      this.lastActivity = Date.now();
      const id = currentTweetId();
      return id ? this.item(id) : null;
    },
    item(id) {
      let it = this.pool.get(id);
      if (!it) {
        const tweet = getState()?.entities?.tweets?.entities?.[id] ?? visibleTweet(id);
        if (!tweet) return null;
        const t = tweet.legacy ?? tweet;
        const note = tweet.note_tweet?.note_tweet_results?.result ?? tweet.note_tweet;
        const src = {
          form: formOf(t.extended_entities?.media),
          text: note?.text ?? t.full_text ?? t.text ?? '', hashtags: (t.entities?.hashtags ?? []).map((h) => h?.text).filter(Boolean),
          mentions: (t.entities?.user_mentions ?? []).map((m) => m?.screen_name).filter(Boolean),
          bio: getState()?.entities?.users?.entities?.[t.user]?.description ?? '',
        };
        const rec = XVSFeatures.extract({
          id, creator: t.user ?? t.user_id_str ?? '', ...src, lang: t.lang, createdAt: Date.parse(t.created_at) || 0,
        });
        XVSFeatures.addToCorpus(this.corpus, rec);
        // Enrichment may replace rec.slots before the full result arrives.
        it = { rec, initialSlots: rec.slots, result: null, entry: null, handle: '', src, media: this.mediaOf(t), liked: !!t.favorited,
          post: { id, creator: rec.creator, ...src, lang: t.lang, createdAt: rec.createdAt } };
        this.pool.set(id, it);
      }
      if (!this.session.library.has(id) || this.pool.size > POOL_MAX) this.indexClip(it);
      it.handle ||= postAuthor(id).user ?? '';
      return it;
    },
    // A Super Like is pressed for the visit it was given in: back on the same
    // clip later it is charged again, and a new one adds to the first.
    visitMore: null,
    visitNudge: null,
    newVisit() { this.visitMore = this.visitNudge = null; },
    isNudged(id) { return this.ready && this.visitNudge === String(id) && !!this.profile.posts.get(String(id))?.ev['like-plus']; },
    // One Nudge per visit. Revisiting a clip allows another.
    nudge() {
      const it = this.current();
      if (!it) return toast('Couldn’t identify this video · reopen the post', '', 'warn');
      const id = String(it.rec.id);
      if (this.isNudged(id)) return;
      XVSProfile.feedback(this.profile, it.rec, 'like-plus', this.corpus, { words: this.tagWords(it.src), stack: true });
      this.visitNudge = id;
      this.save();
      toast('Showing more like this', '', 'tailored');
    },
    isMarked(id) { return this.ready && this.visitMore === String(id) && this.profile.posts.get(String(id))?.explicit === 'more'; },
    // How you watch, as weak evidence (reco/watch.js): qualified playback only,
    // judged once when you move to another clip or leave the viewer.
    watch() {
      this.ensureSession();
      if (!this.ready || feedNow() !== 'tailored' || !inViewer() || settings.off) return this.finish('exit');
      if (document.hidden) {
        if (this.watching) this.watching.lastOk = false;
        return;
      }
      this.lastActivity = Date.now();
      const id = currentTweetId();
      if (this.watching && this.watching.id !== id) this.finish(id ? 'swipe' : 'exit');
      if (!id) return;
      // X can show a cached slide without sending a new viewer response.
      // Snapshot it before the player recycles the slide on the next swipe.
      if (!this.session.library.has(id) || !this.pool.has(id)) this.item(id);
      const w = (this.watching ||= XVSWatch.start(id));
      if (commentsOpen && !w.comments) { w.comments = true; this.acted('comments'); } // comments opened on this clip
      const v = currentVideo();
      XVSWatch.step(w, v
        ? { now: performance.now(), ct: v.currentTime, dur: v.duration, rate: v.playbackRate, paused: v.paused || v.ended, seeking: v.seeking, ready: v.readyState >= 3, hidden: document.hidden, visible: true }
        : { now: performance.now(), visible: false });
      // A displayed frame may precede the post metadata on a cached slide.
      if (w.q >= 1 && !w.exposed && this.pool.has(id)) {
        XVSSession.expose(this.session, this.pool.get(id).rec);
        w.exposed = true;
      }
    },
    // A seek made with our controls (wheel, arrows, progress bar).
    userSeek(from, to) { if (this.watching) XVSWatch.userSeek(this.watching, from, to); },
    finish(how) {
      this.ensureSession();
      const w = this.watching;
      this.watching = null;
      if (!w || !this.ready) return;
      const j = XVSSession.judge(this.session, w, how);
      const it = this.pool.get(w.id) ?? this.item(w.id);
      if (it && how === 'swipe' && !this.skipped.has(w.id)) XVSSession.observe(this.session, it.rec, w, j);
      const e = this.profile.posts.get(w.id);
      if (!j || !it || e?.explicit || this.skipped.has(w.id)) return; // explicit wins
      if (j.kind === 'skip' && e) return; // a quick exit never cancels what you did on the post
      XVSProfile.feedback(this.profile, it.rec, j.kind, this.corpus, { scale: j.scale, words: this.tagWords(it.src) });
      this.learnSearch(it);
      this.save();
    },
    learnSearch(it, value) {
      const ev = this.profile.posts.get(it.rec.id)?.ev || {};
      value ??= ev.more ? 2 : ev.like || ev.bookmark || ev.repost ? 1 : ev.watched || (ev.skip ? -1 : 0);
      XVSDiscover.vote(this.planner, it.rec.id, value, {
        creator: it.rec.creator, handle: it.handle, lang: it.rec.lang,
        words: this.tagWords(it.src).map(w => w.replace(/^#/, '')),
      });
    },
    // ----- Taste tags (the Taste box) -----
    // Readable words for a post: up to 2 hashtags (kept with #) and its 3 topic words.
    tagWords(src) {
      if (!src) return [];
      const tags = (src.hashtags ?? []).slice(0, 2).map((h) => `#${String(h).toLowerCase()}`);
      return [...new Set([...tags, ...this.topicWords(src, 3)])];
    },
    applyLevels() {
      this.profile.levels = new Map();
      this.profile.lessLevels = new Map();
      for (const [word, level] of this.levels) {
        for (const slot of this.tagRec(word).slots) this.profile.levels.set(slot, level);
      }
      for (const [word, level] of this.lessLevels) {
        for (const slot of this.tagRec(word).slots) this.profile.lessLevels.set(slot, level);
      }
      this.profile._view = null;
    },
    // A Less word's strength, 1-10 (as More tags).
    adjustLess(word, level) {
      this.init();
      if (this.locked.includes(word)) return;
      this.lastActivity = Date.now();
      if (!this.lessWords.includes(word)) return;
      this.lessLevels.set(word, clamp(level, 1, 10));
      this.applyLevels();
      this.save();
    },
    // At capacity replace the oldest unlocked entry; keep all locked tags.
    withTag(list, word, limit) {
      if (list.includes(word)) return list;
      if (list.length < limit) return [...list, word];
      const i = list.findIndex((tag) => !this.locked.includes(tag));
      return i < 0 ? list : [...list.slice(0, i), ...list.slice(i + 1), word];
    },
    // A locked tag keeps its place in the list (locked first, in the order you locked them).
    toggleLock(word, kind) {
      this.init();
      if (this.locked.includes(word)) this.locked = this.locked.filter((w) => w !== word);
      else {
        if (kind === 'more' && !this.levels.has(word)) this.adjustTag(word, clamp(Math.round((this.topTags(80).find(([w]) => w === word)?.[1] ?? 1) * 5), 1, 10)); // a learned tag becomes yours
        if (this.typed.includes(word) || this.lessWords.includes(word)) this.locked = [...this.locked, word];
      }
      this.save();
    },
    adjustTag(word, level) {
      this.init();
      if (this.locked.includes(word)) return;
      this.lastActivity = Date.now();
      this.typed = this.withTag(this.typed, word, 40);
      if (!this.typed.includes(word)) return;
      this.levels.set(word, clamp(level, 1, 10));
      for (const key of this.levels.keys()) if (!this.typed.includes(key)) this.levels.delete(key);
      const rec = this.tagRec(word);
      XVSProfile.unmute(this.profile, this.tagSlots(word));
      XVSProfile.feedback(this.profile, rec, 'more', this.corpus, { saved: true, words: [word] });
      this.applyLevels();
      this.save();
    },
    topTags(n) {
      const slot = (w) => XVSFeatures.hash(w) & (XVSFeatures.DIM - 1);
      const out = new Map();
      const preferred = new Set();
      for (const entry of this.profile.posts.values()) {
        if (entry.explicit === 'more') for (const word of entry.words) preferred.add(word);
      }
      for (const [raw, [v, posts]] of XVSProfile.tags(this.profile)) {
        const w = raw.replace(/^#/, '');
        // a word from a single clip is often filler: shown once two clips agree (hashtags and explicit choices always)
        const mine = this.typed.includes(w); // whatever you add is on the list, filler word or not
        if (!mine && ((posts < 2 && !preferred.has(raw) && !raw.startsWith('#')) || SEARCH_STOP.has(w) || this.lessWords.includes(w) || this.profile.muted.has(slot(w)))) continue;
        out.set(w, (out.get(w) || 0) + v);
      }
      for (const w of this.typed) if (!out.has(w)) out.set(w, 0.2); // a word the features drop still shows
      for (const [w, level] of this.levels) out.set(w, level / 5);
      return [...out].filter(([, v]) => v > 0.05).sort((a, b) => b[1] - a[1]).slice(0, n);
    },
    // A typed tag as an engine record: the word as text and as a hashtag.
    tagRec(w) { return XVSFeatures.extract({ id: `tag:${w}`, creator: '', text: w, hashtags: [w] }); },
    // The tag's feature slots plus the whole word's own slot (what topTags checks): a CJK word
    // is split into pieces by the features, so muting only those left it on the list.
    tagSlots(w) { return [...new Set([...this.tagRec(w).slots, XVSFeatures.hash(w) & (XVSFeatures.DIM - 1)])]; },
    cleanTag(w) { return String(w ?? '').trim().toLowerCase().replace(/^[#@]+/, '').replace(/\s+/g, ' ').slice(0, 40); },
    addMore(raw) {
      const w = this.cleanTag(raw);
      if (!w) return;
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      this.removeLess(w, true);
      XVSProfile.unmute(this.profile, this.tagSlots(w));
      this.typed = this.withTag(this.typed, w, 40);
      if (!this.typed.includes(w)) return;
      XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, words: [w] });
      this.save();
      xSearch.forTopic(`${w} filter:videos`, `tag:${w}`, true);
    },
    removeMore(w) {
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      this.locked = this.locked.filter((x) => x !== w);
      if (this.typed.includes(w)) {
        this.typed = this.typed.filter((x) => x !== w);
        this.levels.delete(w);
        this.applyLevels();
        XVSProfile.remove(this.profile, `tag:${w}`);
        xSearch.drop(`tag:${w}`);
      } else XVSProfile.mute(this.profile, this.tagSlots(w)); // a learned word: off for this session
      xSearch.dropWord(w);
      this.autoAt = 0;
      this.save();
    },
    addLess(raw) {
      const w = this.cleanTag(raw);
      if (!w) return;
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      if (this.typed.includes(w)) this.removeMore(w);
      this.lessWords = this.withTag(this.lessWords, w, 20);
      if (!this.lessWords.includes(w)) return;
      XVSProfile.remove(this.profile, `tag:${w}`);
      XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true });
      xSearch.dropWord(w);
      this.autoAt = 0;
      this.save();
    },
    removeLess(w, quiet) {
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      if (!this.lessWords.includes(w)) return;
      this.lessWords = this.lessWords.filter((x) => x !== w);
      this.lessLevels.delete(w);
      this.locked = this.locked.filter((x) => x !== w);
      this.applyLevels();
      XVSProfile.remove(this.profile, `tag:${w}`);
      if (!quiet) this.save();
    },
    unhideCreator(id) {
      this.init();
      this.lastActivity = Date.now();
      XVSProfile.unhide(this.profile, id);
      for (const key of this.skipped) {
        const item = this.pool.get(key);
        if (item?.rec.creator !== id) continue;
        this.skipped.delete(key);
        if (this.planner.votes.get(key)?.value === -2) this.learnSearch(item);
      }
      delete this.hiddenNames[id];
      this.save();
    },
    // A Community whose clips are mostly about what you like: search for the
    // words its clips share with your taste (X's search has no Community
    // filter we can rely on), once per Community per session, behind your own
    // searches in the queue. Only the Community's topic counts, never one clip.
    searchCommunity(groups) {
      const ctx = XVSRank.context(this.profile, this.corpus, Date.now(), 12, undefined, undefined, groups);
      const id = XVSInfer.related(groups, ctx.dots).map(([c]) => c).find((c) => !this.communities.has(c));
      if (!id) return;
      const texts = [...this.pool.values()].filter((it) => it.rec.community === id).map((it) => it.src.text);
      const words = XVSInfer.queryWords(texts, ctx.v.liked, 3, new Set(this.lessWords)).filter((w) => !SEARCH_STOP.has(w));
      if (!words.length) return;
      this.communities.add(id);
      const not = this.lessWords.slice(-3).map((w) => `-${w}`);
      xSearch.forTopic(`${words.join(' OR ')} ${[...not, 'filter:videos'].join(' ')}`, `community:${id}`, false, 0.5);
    },
    // Auto search tags: every 2 min (at a new feed page) the strongest taste-meter
    // tags become one search; strong tags hold their place longer (reco/discover.js
    // rotate). Same queue, spacing and X's waits as every other search.
    autoSearch() {
      const now = Date.now();
      if (now - this.autoAt < 12e4) return;
      this.autoAt = now;
      const top = this.topTags(8);
      const { set, changed } = XVSDiscover.rotate(this.auto, top, now);
      this.auto = set;
      const d = xSearch.d;
      if (changed) xSearch.drop('auto');
      d.queue = d.queue.filter(e => e === d.busy?.entry || (!e.retired && now - e.at < XVSDiscover.OPTS.window));
      const prior = d.queue.find(e => e.owners.has('auto'));
      if (prior && (!prior.started || d.busy?.entry === prior) && now - prior.at < XVSDiscover.OPTS.window) return;
      // Rotate a single slot without displacing a manual search.
      if (d.queue.filter(e => !e.owners.has('auto') || e.owners.size > 1).length >= XVSDiscover.OPTS.size) return;
      const tags = [...set.map(t => t.w), ...top.map(([w]) => w)];
      const pick = XVSDiscover.plan(this.planner, d, now, tags, this.lessWords, this.profile.hidden, Math.random, this.neighbors(tags));
      if (!pick) return;
      xSearch.drop('auto');
      xSearch.forTopic(pick.query, 'auto', false, 0.8, pick.kind);
    },
    searchTop() {
      this.init();
      this.lastActivity = Date.now();
      const top = this.topTags(3).map(([w]) => (w.includes(' ') ? `"${w}"` : w));
      if (top.length) {
        xSearch.forTopic(`${top.join(' OR ')} filter:videos`, 'top', true);
        xSearch.forTopic(`${top.join(' OR ')} filter:follows filter:videos`, 'top'); // from people you follow, next in line
      }
      return top.length;
    },
    // Search words for a post: its hashtags, then its rarest words.
    // Words that tell the topic: specific (rare overall) but shared with
    // other posts (one-off words are often noise), boosted by what this
    // session's evidence has in common; topics you pressed Less on are excluded.
    topicWords(src, n) {
      const slot = (w) => XVSFeatures.hash(w) & (XVSFeatures.DIM - 1);
      const liked = XVSProfile.view(this.profile).liked;
      let top = 0;
      for (const v of liked) if (v > top) top = v;
      const score = (w) => {
        const df = this.corpus.df[slot(w)];
        const idf = Math.log((this.corpus.n + 1) / (df + 1)) + 1;
        return idf * (df < 2 ? 0.5 : 1) * (1 + (top > 0 ? 2 * Math.max(0, liked[slot(w)]) / top : 0));
      };
      return [...new Set(XVSFeatures.words(src.text).filter((w) => w && !SEARCH_STOP.has(w) && !/['’]/.test(w)))]
        .map((w) => [w, score(w)]).sort((a, b) => b[1] - a[1]).slice(0, n)
        // search with the word as written (the engine drops a plural s)
        .map(([w]) => String(src.text).toLowerCase().match(new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\p{L}\\p{N}]?`, 'u'))?.[0] ?? w);
    },
    query(it) {
      const src = it.src ?? {};
      const tags = (src.hashtags ?? []).slice(0, 2).map((h) => `#${h}`);
      const pick = [...tags, ...this.topicWords(src, 4 - tags.length)].filter(raw => {
        const word = this.cleanTag(raw);
        return !this.lessWords.includes(word) && !this.profile.muted.has(XVSFeatures.hash(word) & (XVSFeatures.DIM - 1));
      });
      if (!pick.length) return '';
      const not = this.lessWords.filter((w) => !pick.includes(w)).slice(-3).map((w) => `-${w}`);
      return `${pick.join(' OR ')} ${[...not, 'filter:videos'].join(' ')}`;
    },
    // A like, bookmark, repost, comments or profile visit made here counts
    // at once, once per post and kind (one bounded entry per post).
    acted(kind, on = true) {
      const it = this.current();
      if (!it) return;
      const id = it.rec.id;
      const account = ['like', 'bookmark', 'repost'].includes(kind);
      if (kind === 'like') {
        it.liked = on;
        it.confirmedLike = on;
        for (const key of it.media) {
          if (on) this.likedMedia.add(key);
          else if (![...this.pool.values()].some(other => other.liked && other.media.includes(key))) this.likedMedia.delete(key);
        }
      }
      // Even an undo marks the flag as handled, so a stale response cannot reseed it.
      if (!this.mark(kind, id) && (!account || !!this.profile.posts.get(id)?.ev[kind] === on)) return;
      if (on) XVSProfile.feedback(this.profile, it.rec, kind, this.corpus, { words: this.tagWords(it.src) });
      else XVSProfile.undoAction(this.profile, id, kind);
      if (account) { this.learnSearch(it); this.seed(it, `${kind}:${id}`, { like: 0.5, bookmark: 0.7, repost: 0.8 }[kind], on); }
      this.save();
    },
    // A clip you loved: queue X's own recommendations for it (its wells).
    // owner: what supports them, so taking that back drops them.
    seed(it, owner, support, on = true) {
      if (!on) return xSearch.drop(owner);
      const id = String(it.rec.id);
      if (this.profile.hidden.has(it.rec.creator) || this.skipped.has(id) || this.profile.posts.get(id)?.explicit === 'less-topic') return;
      for (const kind of WELL_KINDS) xSearch.forTopic(`${kind}:${id}`, owner, false, Math.min(1, support * XVSDiscover.weight(this.planner, kind)), kind);
    },
    replied(id, text) {
      const it = this.pool.get(id) ?? this.item(id);
      if (!it) return;
      if (settings.learnReplies && text) { this.note(id).reply = String(text).replace(/^(@\w+\s+)+/, '').slice(0, 280); this.enrich(id); } // your words, without the @names X puts first
      if (!this.mark('reply', id)) return;
      XVSProfile.feedback(this.profile, it.rec, 'reply', this.corpus, { words: this.tagWords(it.src) });
      this.lastActivity = Date.now();
      this.dirty = true;
    },
    // Learn from comments (an option, off by default): a clip's terms gain the
    // words of your reply and of comments X already loaded (reco/features.js
    // weighs and caps them). Kept for this session only, on this device.
    note(id) {
      let n = this.notes.get(id);
      if (!n) {
        this.notes.set(id, (n = { reply: '' }));
        if (this.notes.size > 300) this.notes.delete(this.notes.keys().next().value);
      }
      return n;
    },
    enrich(id) {
      const it = this.pool.get(id);
      const n = this.notes.get(id);
      if (!it?.post || !n) return;
      const r = XVSFeatures.extract({ ...it.post, reply: n.reply });
      Object.assign(it.rec, { slots: r.slots, tf: r.tf, _vecN: -1 });
      XVSProfile.refresh(this.profile, it.rec, this.corpus);
      this.dirty = true;
    },
    // First time for this kind on this post this session?
    mark(kind, id) {
      const key = `${{ 'like-plus': 'lp', reply: 'rp' }[kind] ?? kind.slice(0, 2)}:${id}`; // two letters per kind (like / like-plus and repost / reply must differ)
      if (this.seeded.has(key)) return false;
      this.seeded.add(key);
      return true;
    },
    // Super Like: pressed again during the same visit it is taken back (that
    // visit's share only; the entry goes once none is left, passive signals
    // stay). On a later visit it is charged again and adds (reco/profile.js).
    more() {
      const op = diag.op('taste.super_like');
      const it = this.current();
      if (!it) { op.end('failed', { reason: 'no_clip' }); return toast('Couldn’t identify this video · reopen the post', '', 'warn'); }
      const id = String(it.rec.id);
      const undo = this.isMarked(id);
      const before = this.profile.posts.get(id);
      const again = !undo && before?.explicit === 'more';
      XVSProfile.feedback(this.profile, it.rec, undo ? 'more-undo' : 'more', this.corpus, { words: this.tagWords(it.src), stack: true });
      this.learnSearch(it);
      this.visitMore = undo ? null : id;
      if (undo && this.profile.posts.get(id)?.explicit !== 'more') xSearch.drop(id);
      else if (!undo && !again) { xSearch.forTopic(this.query(it), id); this.seed(it, id, 1); }
      this.save();
      op.end('succeeded', { undo, again });
      ui.pulseTailored('more');
      if (undo) toast('Taken back', '', 'more');
      else if (again) toast('Preference strengthened', '', 'more');
      else { ui.noteDot('more'); toast('Strong preference saved', '', 'more'); }
    },
    hideCreator() {
      const op = diag.op('taste.less');
      const it = this.current();
      if (!it) { op.end('failed', { reason: 'no_clip' }); return toast('Couldn’t identify this video · reopen the post', '', 'warn'); }
      XVSProfile.feedback(this.profile, it.rec, 'less-creator', this.corpus);
      if (/^\w{1,15}$/.test(it.handle)) this.hiddenNames[it.rec.creator] = it.handle;
      this.learnSearch(it, -2);
      xSearch.drop('auto');
      this.skipped.add(it.rec.id);
      this.save();
      op.end('succeeded', { topic: false });
      ui.pulseTailored('less');
      ui.noteDot('less');
      step(1, 'hidden creator');
      return it.rec.creator;
    },
    // Posts already queued in X when their creator was hidden: skip on arrival.
    skipHidden() {
      if (!this.ready || feedNow() !== 'tailored') return;
      const id = currentTweetId();
      if (!id || this.skipped.has(id)) return;
      let creator = this.pool.get(id)?.rec.creator;
      if (!creator) { const t = getState()?.entities?.tweets?.entities?.[id]; creator = t?.user ?? t?.user_id_str; }
      if (!creator || !this.profile.hidden.has(String(creator))) return;
      this.skipped.add(id);
      step(1, 'hidden creator');
    },
  };
  // Taste profile and branch changes as operations: one start, one outcome
  // (from the method's own result), never the profile's name or tags.
  {
    const errReason = (msg) => (!msg ? null : /limit/i.test(msg) ? 'limit' : /name|taken|in use/i.test(msg) ? 'name' : /no longer|Nothing/i.test(msg) ? 'missing' : 'storage');
    const ops = {
      applyProfile: ['taste.profile_apply', (r) => (r ? null : 'other'), (name) => ({ origin: savedProfiles().some((p) => p.name === name) ? 'own' : 'preset' })],
      saveProfile: ['taste.profile_save', errReason],
      revertProfile: ['taste.profile_revert', errReason],
      editProfile: ['taste.profile_edit', errReason],
      applyBranch: ['taste.branch_on', (r) => (r ? null : 'other')],
      leaveBranch: ['taste.branch_off', (r) => (r ? null : 'other')],
      saveBranch: ['taste.branch_save', (r) => errReason(r?.error)],
      resetSession: ['taste.reset_session', () => null],
      clear: ['taste.clear', (ok) => (ok ? null : 'storage')],
    };
    for (const [m, [kind, failed, data]] of Object.entries(ops)) {
      const fn = tailored[m];
      tailored[m] = function (...args) {
        const op = diag.op(kind, data ? (() => { try { return data(...args); } catch { return {}; } })() : {});
        try {
          const r = fn.apply(this, args);
          const why = failed(r);
          op.end(why ? 'failed' : 'succeeded', why ? { reason: why } : {});
          return r;
        } catch (e) { op.end('failed', { reason: 'error', err: e }); throw e; }
      };
    }
  }
  // Algorithmic and Creator: posts and media already served in this feed are
  // taken out of X's next pages before they play, so they are never skipped
  // on screen (always: "fewer repeats"). More discovery on also moves clips
  // from earlier feeds of this tab to the end of a page, and skips a repeat
  // that still reaches the screen. A page made only of repeats keeps one entry with its
  // cursor, so X keeps paging and the feed can't corner itself (the on-screen skip
  // then handles it, and shows the repeat when nothing else is left).
  // Observe X's own page loads. A temporarily last slot is not a dead end.
  let progress = { pending: 0, failed: false, changed: 0 };
  let tail = null;
  function trackPage() {
    const state = progress;
    state.pending++;
    return status => {
      state.pending--;
      state.failed = !(status >= 200 && status < 300);
      state.changed = performance.now();
    };
  }
  const repeatSeen = new WeakMap();
  function repeatXhr(xhr, url, value) {
    if (settings.off || !FEED_PAGE.test(url) || !inViewer()) return value;
    const normalize = (json) => repeats.filterPage(json);
    const hit = repeatSeen.get(xhr);
    if (hit) return typeof value === 'string' ? hit.text ?? value : value;
    try {
      if (typeof value === 'string') {
        const text = JSON.stringify(normalize(JSON.parse(value)));
        repeatSeen.set(xhr, { text });
        return text;
      }
      if (value && typeof value === 'object') { repeatSeen.set(xhr, {}); normalize(value); }
    } catch (e) {
      repeatSeen.set(xhr, { text: typeof value === 'string' ? value : undefined });
      diag.ev('feed.repeat_filter_failed', { err: e });
    }
    return value;
  }
  // A repost served as a slide of its own opens its comments but X's player
  // stays blank. In every feed page the repost becomes its original; a repost
  // of a post already on the page (or the post you opened) is dropped.
  function unrepost(json) {
    const pin = location.pathname.match(statusPath)?.[2];
    let swapped = 0;
    let dropped = 0;
    const find = (o, depth) => {
      if (!o || typeof o !== 'object' || depth > 12) return;
      if (Array.isArray(o.entries) && o.entries.some((e) => e?.entryId)) {
        const ids = new Set(o.entries.map((e) => e?.entryId));
        if (pin) ids.add(`tweet-${pin}`);
        for (const e of [...o.entries]) {
          if (!/^tweet-\d+$/.test(e?.entryId ?? '')) continue;
          const tr = e.content?.itemContent?.tweet_results;
          const r = tr?.result?.tweet ?? tr?.result;
          const orig = (r?.legacy?.retweeted_status_result ?? r?.retweeted_status_result)?.result;
          const media = (r?.legacy ?? r)?.extended_entities?.media ?? [];
          const textOnlyRT = /^RT @[A-Za-z0-9_]+:/.test(r?.legacy?.full_text ?? '') && !media.some(m => m.type === 'video' || m.type === 'animated_gif');
          if (!textOnlyRT && !r?.retweeted_status_result && !r?.legacy?.retweeted_status_result && !r?.legacy?.retweeted_status_id_str && !r?.retweeted_status_id_str) continue;
          const o2 = orig?.tweet ?? orig;
          const id = `tweet-${o2?.rest_id}`;
          const originalMedia = (o2?.legacy ?? o2)?.extended_entities?.media ?? [];
          if (!o2?.rest_id || !originalMedia.some(m => m.type === 'video' || m.type === 'animated_gif') || ids.has(id)) { o.entries.splice(o.entries.indexOf(e), 1); dropped++; continue; }
          tr.result = orig;
          e.entryId = id;
          ids.add(id);
          swapped++;
        }
        return;
      }
      for (const k in o) find(o[k], depth + 1);
    };
    find(json, 0);
    if (swapped || dropped) diag.ev('feed.reposts', { swapped, dropped });
    return json;
  }
  // Tailored only touches X's responses while that feed is chosen.
  // Relay connections keep pagination on the original edges. Rank only
  // playable nodes from this response and keep cursors and pageInfo in place.
  function rankConnection(root) {
    const edges = root?.edges ?? root?.timeline?.edges;
    if (!Array.isArray(edges)) return false;
    const slots = [];
    const nodes = new Map();
    const pin = location.pathname.match(statusPath)?.[2];
    for (const edge of edges) {
      const node = edge?.node;
      const result = node?.tweet_results?.result ?? node?.tweet ?? node;
      const post = tailored.post(result);
      if (!post || post.id === pin) continue;
      if (nodes.has(post.id)) return false;
      nodes.set(post.id, node);
      slots.push(edge);
    }
    if (!slots.length) return false;
    const entries = [...nodes].map(([id, node]) => ({
      entryId: 'tweet-' + id,
      content: { itemContent: { tweet_results: { result: node.tweet_results?.result ?? node.tweet ?? node } } },
    }));
    tailored.rewrite({ entries }, nodes);
    const order = entries.map(e => e.entryId.slice(6));
    if (order.some(id => !nodes.has(id))) return false;
    const unused = new Set(slots.slice(order.length));
    for (const [i, id] of order.entries()) slots[i].node = nodes.get(id);
    for (let i = edges.length - 1; i >= 0; i--) if (unused.has(edges[i])) edges.splice(i, 1);
    return true;
  }
  const tailoredSeen = new WeakMap();
  function tailoredXhr(xhr, url, value) {
    if (!tailored.on()) return repeatXhr(xhr, url, value);
    const hit = tailoredSeen.get(xhr);
    if (hit) return typeof value === 'string' ? hit.text ?? value : value;
    const inFeed = inViewer() && urlMode() !== 'creator' && !settings.off;
    const isPage = inFeed && FEED_PAGE.test(url);
    const rewrite = json => {
      const before = tailored.stats?.ranked ?? 0;
      const data = json?.data;
      const root = data?.immersiveMedia ?? data?.immersive_media ?? data?.immersiveTimeline ?? data?.immersive_timeline;
      if (root && rankConnection(root)) {
        progress.ranked = true;
      } else if (/\/immersiveTimelineQuery\/?(?:[?#]|$)/i.test(url)) {
        // Never rewrite unrelated Relay records or invent a timeline.
        if (!root) return json;
        if (root.edges || root.timeline?.edges) { tailored.capture(root); return json; }
        tailored.rewrite(root);
      } else tailored.rewrite(root ?? json);
      if (tailored.stats.ranked > before) progress.ranked = true;
      return json;
    };
    if (FEED_PAGE.test(url) && !isPage) diag.ev('tailored.page_skipped', { viewer: inViewer(), mode: urlMode(), off: !!settings.off });
    try {
      if (typeof value === 'string') {
        if (!isPage) {
          const out = repeatXhr(xhr, url, value);
          tailoredSeen.set(xhr, { text: out });
          setTimeout(() => { try { if (!settings.off && !chatRoute() && tailored.on()) tailored.capture(JSON.parse(value)); } catch { /* not JSON */ } });
          return out;
        }
        const text = JSON.stringify(rewrite(JSON.parse(value)));
        tailoredSeen.set(xhr, { text });
        return text;
      }
      if (value && typeof value === 'object') {
        tailoredSeen.set(xhr, {});
        if (isPage) rewrite(value);
        else { repeatXhr(xhr, url, value); setTimeout(() => { try { if (!settings.off && !chatRoute() && tailored.on()) tailored.capture(value); } catch { /* ignore */ } }); }
      }
    } catch (e) {
      tailoredSeen.set(xhr, { text: typeof value === 'string' ? value : undefined });
      tailored.fail(e);
    }
    return value;
  }
  // Apply the same viewer-page transform for fetch and XHR. Other pages only supply candidates.
  const nativeFetch = window.fetch;
  if (typeof nativeFetch === 'function') {
    window.fetch = function (input, init) {
      const pending = nativeFetch.apply(this, arguments);
      try {
        if (settings.off || chatRoute()) return pending;
        const url = String(input?.url ?? input ?? '');
        xSearch.learn(init?.method ?? input?.method, url, init?.body);
        const viewerPage = FEED_PAGE.test(url);
        const inspect = tailored.on() && GRAPHQL.test(url) && urlMode() !== 'creator';
        if ((viewerPage || inspect) && inViewer() && !settings.off) {
          const route = location.pathname;
          const state = progress;
          const finish = viewerPage ? trackPage() : () => {};
          return pending.then(async res => {
            if (!res.ok) { finish(res.status); return res; }
            try {
              const value = await res.clone().text();
              if (location.pathname !== route || state !== progress || settings.off) return res;
              const body = tailoredXhr(res, url, value);
              if (body === value) return res;
              const headers = new Headers(res.headers);
              headers.delete('content-length');
              headers.delete('content-encoding');
              const result = new Response(body, { status: res.status, statusText: res.statusText, headers });
              for (const key of ['url', 'type', 'redirected']) Object.defineProperty(result, key, { value: res[key] });
              return result;
            } catch { return res; }
            finally { finish(res.status); }
          }, err => { finish(0); throw err; });
        }
        if (tailored.on() && GRAPHQL.test(url)) {
          pending.then((res) => res.clone().json()).then((json) => { if (!settings.off && !chatRoute() && tailored.on()) tailored.capture(json); }).catch(() => { /* not JSON */ });
        }
      } catch { /* never break X's request */ }
      return pending;
    };
  }

  // Candidate discovery for Tailored: X's own video search, the same request
  // X's search page makes, for the topics you support, and wells: X's own
  // recommendations for a clip you loved (reco/discover.js picks which and
  // when: a small queue, one request at a time, limits and backoff).
  // Results join the pool; X's next feed page can then play them.
  // Read X's search results without editing the response. Only follow known
  // item wrappers inside a timeline. Quotes and ads are not search hits.
  function searchPage(data) {
    if (!data || typeof data !== 'object') return null;
    const search = data.search_by_raw_query?.search_timeline;
    const timeline = search?.timeline ?? search ?? data.timeline;
    const instructions = timeline?.instructions;
    const rows = new Map();
    let cursor = null, recognized = false;
    const promoted = o => o?.promotedMetadata || o?.promoted_metadata || /^promoted-/.test(o?.entryId);
    function result(raw) {
      const t = raw?.tweet ?? raw;
      const original = (t?.legacy?.retweeted_status_result ?? t?.retweeted_status_result)?.result;
      const tweet = original?.tweet ?? original ?? t;
      if (tweet?.rest_id && tweet.legacy && !promoted(tweet)) rows.set(tweet.rest_id, tweet);
    }
    function entry(e, depth = 0) {
      if (!e || depth > 4) return;
      const content = e.content ?? e.item ?? e;
      const item = content.itemContent ?? content.item?.itemContent ?? content;
      if (promoted(e) || promoted(content) || promoted(item)) { recognized = true; return; }
      const c = content.operation?.cursor ?? item;
      const type = c.cursorType ?? content.cursorType;
      if (type || /^cursor-/.test(e.entryId)) {
        recognized = true;
        const value = c.value ?? content.value;
        if ((type === 'Bottom' || (!type && /^cursor-bottom/.test(e.entryId))) && typeof value === 'string' && value) cursor = value;
        return;
      }
      if (item.tweet_results) {
        recognized = true;
        result(item.tweet_results.result);
      }
      if (Array.isArray(content.items)) for (const child of content.items) entry(child, depth + 1);
    }
    if (Array.isArray(instructions)) {
      recognized = instructions.length === 0;
      for (const ins of instructions) {
        if (ins?.entry) entry(ins.entry);
        for (const entries of [ins?.entries, ins?.moduleItems]) {
          if (!Array.isArray(entries)) continue;
          if (!entries.length) recognized = true;
          for (const e of entries) entry(e);
        }
      }
    } else {
      // Older response wrappers can contain a flat list. Stop at the first
      // tweet boundary so a quoted post or nested cursor cannot leak out.
      function walk(o, depth) {
        if (!o || typeof o !== 'object' || depth > 14 || promoted(o)) return;
        if (o.__typename === 'Tweet' || o.__typename === 'TweetWithVisibilityResults') return result(o);
        if (o.tweet_results) return result(o.tweet_results.result);
        if (o.cursorType) return entry(o);
        for (const child of Object.values(o)) walk(child, depth + 1);
      }
      walk(data, 0);
      recognized = rows.size > 0;
    }
    return recognized ? { rows: [...rows.values()], cursor } : null;
  }
  // Wells: X's own recommendations for one clip, queued like searches
  // (reco/discover.js) under the key `<kind>:<post id>`.
  //   similar: the video feed X opens on that clip (ImmersiveMedia, or the
  //            rebuilt client's immersiveTimelineQuery);
  //   detail:  the "Discover more" posts X lists under the post (TweetDetail),
  //            never its replies or quoted posts.
  // Request shapes are learned from X's own requests and kept in memory only.
  const WELL_KINDS = ['similar', 'detail'];
  const WELL_KEY = /^(similar|detail):(\d+)$/;
  const WELL_OPS = { ImmersiveMedia: 'similar', immersiveTimelineQuery: 'similar', TweetDetail: 'detail' };
  // An observed request -> its shape with `key` naming the variable that held
  // seedId, cursor left out; null for anything else.
  function wellTemplate({ method = 'GET', url, body }, seedId) {
    const m = String(url ?? '').match(/^(?:https:\/\/x\.com)?(\/(?:i\/api\/)?graphql\/[\w-]+\/(\w+))\/?(?:\?([^#]*))?(?:#|$)/);
    const kind = m && Object.hasOwn(WELL_OPS, m[2]) && WELL_OPS[m[2]];
    if (!kind || !seedId) return null;
    const post = String(method).toUpperCase() === 'POST';
    let fields, variables;
    try {
      fields = post ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(m[3] ?? ''));
      variables = post ? fields?.variables : JSON.parse(fields.variables);
    } catch { return null; }
    if (!variables || typeof variables !== 'object' || Array.isArray(variables)) return null;
    const key = Object.keys(variables).find(k => k !== 'cursor' && String(variables[k]) === String(seedId));
    if (!key) return null;
    const kept = { ...variables };
    delete kept.cursor;
    const rest = { ...fields };
    delete rest.variables;
    return { kind, method: post ? 'POST' : 'GET', path: m[1], key, variables: kept, rest };
  }
  // The same request for another post, or its next page.
  function wellRequest(shape, id, cursor) {
    const variables = { ...shape.variables, [shape.key]: String(id), ...(cursor && { cursor }) };
    if (shape.method === 'POST') return { url: shape.path, method: 'POST', body: JSON.stringify({ ...shape.rest, variables }) };
    return { url: `${shape.path}?${new URLSearchParams({ variables: JSON.stringify(variables), ...shape.rest })}`, method: 'GET' };
  }
  // TweetDetail: the posts of X's related module only. One page, no cursor.
  function detailPage(data) {
    const conversation = data?.threaded_conversation_with_injections_v2 ?? data?.threaded_conversation_with_injections;
    if (!Array.isArray(conversation?.instructions)) return null;
    const related = id => /^tweetdetailrelatedtweets/i.test(id ?? '');
    const list = a => (Array.isArray(a) ? a : []);
    const entries = conversation.instructions.flatMap(ins => [
      ...list(ins?.entries).flatMap(e => (related(e?.entryId) ? [e] : list(e?.content?.items).filter(i => related(i?.entryId)))),
      ...(related(ins?.moduleEntryId) ? list(ins.moduleItems) : []),
    ]);
    return { rows: searchPage({ timeline: { instructions: [{ entries }] } }).rows, cursor: null };
  }
  // The immersive feed: Relay edges or a URT timeline.
  function similarPage(data) {
    const root = data?.immersiveMedia ?? data?.immersive_media ?? data?.immersiveTimeline ?? data?.immersive_timeline;
    const edges = root?.edges ?? root?.timeline?.edges;
    if (!Array.isArray(edges)) return searchPage(root ? { timeline: root.timeline ?? root } : data);
    const promoted = o => o?.promotedMetadata || o?.promoted_metadata;
    const rows = edges.map(e => e?.node).filter(n => n && !promoted(n)).map(n => n.tweet_results?.result ?? n.tweet ?? n)
      .filter(r => (r?.rest_id || r?.tweet?.rest_id) && !promoted(r));
    const info = root.pageInfo ?? root.timeline?.pageInfo;
    return { rows, cursor: info?.hasNextPage !== false && typeof info?.endCursor === 'string' && info.endCursor || null };
  }
  // How long the server asks us to wait, in ms (0 when it doesn't say).
  const retryMs = (res) => {
    const now = Date.now();
    const reset = Number(res.headers.get('x-rate-limit-reset'));
    const raw = res.headers.get('retry-after');
    const seconds = raw == null || !raw.trim() ? NaN : Number(raw);
    const date = raw && !Number.isFinite(seconds) ? Date.parse(raw) : NaN;
    return Math.max(0,
      Number.isFinite(reset) && reset > 0 ? reset * 1000 - now : 0,
      Number.isFinite(seconds) && seconds >= 0 ? seconds * 1000 : 0,
      Number.isFinite(date) ? date - now : 0);
  };
  function searchFailure(response, body, page) {
    const errors = Array.isArray(body?.errors) ? body.errors : [];
    const error = (reason, status = response.status) => ({ reason, status });
    if (!response.ok) return error(response.status === 404 ? 'stale_meta' : 'http');
    if (errors.some(e => e?.code === 88 || e?.extensions?.code === 'RATE_LIMITED')) return error('graphql', 429);
    if (errors.some(e => [32, 89, 215].includes(e?.code) || e?.extensions?.code === 'UNAUTHENTICATED')) return error('signed_out', 401);
    if (errors.some(e => e?.extensions?.code === 'FORBIDDEN')) return error('graphql', 403);
    if (errors.some(e => e?.extensions?.code === 'PERSISTED_QUERY_NOT_FOUND' || /PersistedQueryNotFound|features cannot be null/i.test(e?.message ?? '')))
      return error('stale_meta', 404);
    if (page && (!errors.length || page.rows.length)) return null;
    return error(errors.length ? 'graphql' : 'schema');
  }
  const xSearch = {
    d: XVSDiscover.create(),
    meta: null,
    ctl: null, // the running request, cancelled when its query is dropped
    warned: false,
    templates: {}, // well request shapes learned from X's own requests, by kind
    // The queued searches, newest first, wells once per clip (shown in the Taste box).
    queries() {
      const seeds = new Set();
      return this.d.queue.filter((e) => !e.retired).map((e) => e.query)
        .filter((q) => { const seed = q.match(WELL_KEY)?.[2]; return !seed || (!seeds.has(seed) && seeds.add(seed)); });
    },
    removeQuery(query) {
      const seed = query.match(WELL_KEY)?.[2];
      for (const q of seed ? WELL_KINDS.map((k) => `${k}:${seed}`) : [query])
        if (XVSDiscover.removeQuery(this.d, q)) this.ctl?.abort();
    },
    // X's own TweetDetail or immersive request for the post on screen.
    learn(method, url, body) {
      if (!/\/graphql\/[\w-]+\/(?:TweetDetail|ImmersiveMedia|immersiveTimelineQuery)\b/.test(url)) return;
      try {
        for (const id of [location.pathname.match(statusPath)?.[2], currentTweetId()]) {
          const shape = wellTemplate({ method, url, body }, id);
          if (shape) { this.templates[shape.kind] = shape; return; }
        }
      } catch { /* never break X's request */ }
    },
    template(kind) { return this.templates[kind] ?? (kind === 'detail' ? this.meta?.detail : null); },
    async getMeta(signal) {
      if (this.meta) return this.meta;
      const src = [...document.scripts].map((el) => el.src).find((u) => /^https:\/\/abs\.twimg\.com\/responsive-web\/client-web[^/]*\/main\.[^/]+\.js$/.test(u));
      if (!src) throw new Error('X’s main script not found');
      const response = await nativeFetch.call(window, src, { signal, cache: 'no-cache', credentials: 'omit', redirect: 'error' });
      if (response.ok === false) throw new Error('Search metadata unavailable');
      const txt = await response.text();
      signal.throwIfAborted();
      const op = (name) => txt.match(new RegExp(`queryId:"([\\w-]+)",operationName:"${name}",operationType:"query",metadata:\\{featureSwitches:\\[([^\\]]*)\\](?:,fieldToggles:\\[([^\\]]*)\\])?`));
      const m = op('SearchTimeline');
      const bearer = txt.match(/"Bearer (AAAAAAAAAAAAAAAAAAAAA[\w%]+)"/)?.[1] ?? txt.match(/"(AAAAAAAAAAAAAAAAAAAAA[\w%]{40,})"/)?.[1];
      if (!m || !bearer) throw new Error('X’s search request not found');
      const fs = window.__INITIAL_STATE__?.featureSwitch;
      const on = (f) => { const v = fs?.user?.config?.[f]?.value ?? fs?.defaultConfig?.[f]?.value; return typeof v === 'boolean' ? v : false; };
      const names = (list) => list.split(',').map((f) => f.replace(/"/g, '')).filter(Boolean);
      const features = (list) => Object.fromEntries(names(list).map((f) => [f, on(f)]));
      // TweetDetail as X's post page sends it, until X's own request is seen.
      const detail = op('TweetDetail');
      this.meta = { id: m[1], features: features(m[2]), bearer, detail: detail && {
        kind: 'detail', method: 'GET', path: `/i/api/graphql/${detail[1]}/TweetDetail`, key: 'focalTweetId',
        variables: { with_rux_injections: false, rankingMode: 'Relevance', includePromotedContent: false, withCommunity: true, withQuickPromoteEligibilityTweetFields: true, withBirdwatchNotes: true, withVoice: true },
        rest: { features: JSON.stringify(features(detail[2])), ...(detail[3] && { fieldToggles: JSON.stringify(Object.fromEntries(names(detail[3]).map((f) => [f, false]))) }) },
      } };
      return this.meta;
    },
    // Spacing and X's waits are shared by every tab, so two Tailored tabs
    // don't search twice as often.
    gateIn() {
      const g = readJSON(localStorage, GATE_KEY);
      if (Number.isFinite(g?.last)) this.d.last = Math.max(this.d.last, g.last);
      if (Number.isFinite(g?.blockedUntil) && g.blockedUntil > this.d.blockedUntil)
        XVSDiscover.waitUntil(this.d, g.blockedUntil, Number.isFinite(g.last) ? g.last : Date.now());
    },
    gateOut() {
      this.gateIn();
      try { localStorage.setItem(GATE_KEY, JSON.stringify({ last: Number.isFinite(this.d.last) ? this.d.last : null, blockedUntil: this.d.blockedUntil })); } catch (e) { diag.ev('storage.write_failed', { key: 'gate', err: e }); }
    },
    // A supported topic: owner = the post or tag that supports it.
    forTopic(query, owner, byUser, support = 1, strategy) { if (query) { this.gateIn(); this.run(XVSDiscover.add(this.d, { query, owner: owner ?? query, byUser: !!byUser, support, strategy }, Date.now())); } },
    // A new feed page arrived: maybe fetch more for one queued topic.
    refill() { this.gateIn(); this.run(XVSDiscover.next(this.d, Date.now(), XVSDiscover.OPTS, tailored.planner)); },
    // Support taken back (Super Like undone, tag removed).
    drop(owner) { if (XVSDiscover.remove(this.d, owner)) this.ctl?.abort(); },
    // A word you removed or moved to Less of: every queued search that looks
    // for it stops (its own tag search, "my top tags", a suggestion search,
    // a Community search), not only the one it started.
    dropWord(w) {
      const matches = x => x.trim().replace(/^"|"$/g, '').replace(/^#/, '').toLowerCase() === w;
      const uses = (q) => q.replace(/\s*filter:\w+/g, '').replace(/\s+-\S+/g, '').replace(/[()]/g, ' ').split(' OR ').some(matches);
      for (const q of this.queries()) if (uses(q) || this.d.queue.some(e => e.query === q && e.strategy &&
        (q.match(/"[^"]+"|[^\s()]+/g) || []).some(matches))) this.removeQuery(q);
    },
    reset() { this.ctl?.abort(); this.d = XVSDiscover.create(); },
    // What is sent: the query, limited to recent posts (Age preference: 7 days
    // when fresh .. 90 days when any time) and without creators you hid.
    fresh(query) {
      const days = Math.round(7 + 83 * (tailored.prefs?.age ?? DEFAULT_POST_AGE) ** 2);
      const since = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
      const hid = Object.values(tailored.hiddenNames ?? {}).slice(-3).map((h) => `-from:${h}`);
      return [query, ...hid, `since:${since}`].join(' ');
    },
    async run(job) {
      if (!job) return;
      this.gateOut(); // claim the slot before the request goes out
      const ctl = (this.ctl = new AbortController());
      let expired = false;
      const deadline = setTimeout(() => {
        if (ctl.signal.aborted) return;
        expired = true;
        ctl.abort();
      }, 15000);
      const d = this.d;
      let res = { ok: false, status: 0 };
      const well = job.query.match(WELL_KEY);
      // what kind of search (never its words): the owner's kind
      const category = /^\d+$/.test(job.owner ?? '') ? 'post' : (String(job.owner ?? '').match(/^(tag|branch|long|community|auto|top|suggestion)\b/)?.[1] ?? 'other');
      const op = well
        ? diag.op('discovery.well', { category: well[1], page: job.cursor ? 'next' : 'first' })
        : diag.op('discovery.search', { category, page: job.cursor ? 'next' : 'first', words: job.query.split(' OR ').length });
      let why = 'error';
      try {
        why = 'meta';
        const { id, features, bearer } = await this.getMeta(ctl.signal);
        ctl.signal.throwIfAborted();
        const csrf = document.cookie.match(/(?:^|; )ct0=([^;]+)/)?.[1];
        why = 'signed_out';
        if (!csrf) throw new Error('not signed in');
        const shape = well && this.template(well[1]);
        if (well && !shape) { res = { skipped: true }; op.end('canceled', { reason: 'missing' }); return; } // X's request not seen yet
        why = 'error';
        const req = well ? wellRequest(shape, well[2], job.cursor) : { url: `/i/api/graphql/${id}/SearchTimeline`, method: 'POST', body: JSON.stringify({
          variables: { rawQuery: this.fresh(job.query), count: 20, querySource: 'typed_query', product: 'Media', ...(job.cursor && { cursor: job.cursor }) }, features, queryId: id }) };
        const r = await nativeFetch.call(window, req.url, {
          method: req.method,
          credentials: 'include',
          signal: ctl.signal,
          headers: { authorization: `Bearer ${bearer}`, 'content-type': 'application/json', 'x-csrf-token': csrf, 'x-twitter-auth-type': 'OAuth2Session', 'x-twitter-active-user': 'yes' },
          ...(req.body && { body: req.body }),
        });
        // A successful HTTP transport can still carry a GraphQL failure.
        // Treat a real empty timeline as success, never an error-only envelope.
        const json = r.ok ? await r.json() : null;
        ctl.signal.throwIfAborted();
        const page = (well ? { similar: similarPage, detail: detailPage }[well[1]] : searchPage)(json?.data);
        const failure = searchFailure(r, json, page);
        if (failure) {
          why = failure.reason;
          res = { ok: false, status: failure.status, retryAfter: retryMs(r) };
          if (why === 'stale_meta' && d === this.d && !job.entry.refreshed) {
            // Retry once on a normal, paced refill. No immediate second request.
            this.meta = null;
            if (well) delete this.templates[well[1]];
            job.entry.refreshed = true;
            res.refresh = true;
          }
          if (res.retryAfter || res.status === 429) diag.ev('discovery.backoff', { status: res.status, waitMs: res.retryAfter });
          throw new Error('Search failed');
        }
        if (d !== this.d || !XVSDiscover.current(d, job)) { res = { ok: true }; op.end('canceled', { reason: 'dropped' }); return; } // dropped meanwhile: results discarded
        const fresh = page.rows.length ? tailored.captureSearch(page.rows) : [];
        XVSDiscover.attribute(tailored.planner, job.entry.strategy, fresh, job.query);
        // the long-video search counts only clips of your lengths, so it retires when it stops finding them
        const long = isLongQuery(job.query) ? fresh.filter((k) => XVSRank.fitsLength(tailored.pool.get(k)?.rec.dur, tailored.prefs.bands) && tailored.pool.get(k)?.rec.dur > 0).length : null;
        const found = long ?? fresh.length;
        res = { ok: true, cursor: page.cursor, found };
        op.end('succeeded', { found, fresh: fresh.length, pool: tailored.pool.size, queued: d.queue.length, status: r.status });
        if (found && !job.cursor) ui.noteDot('more');
      } catch (e) {
        if (expired) op.end('timeout', { reason: 'deadline' });
        else if (ctl.signal.aborted) { res = { ok: false, aborted: true }; op.end('canceled', { reason: 'aborted' }); }
        else op.end('failed', { reason: why, ...(res.status && { status: res.status }), ...(why !== 'http' && { err: e }) });
      } finally {
        clearTimeout(deadline);
        XVSDiscover.done(d, job, res, Date.now());
        if (d === this.d) this.gateOut(); // a wait X asked for holds in every tab
        if (this.ctl === ctl) this.ctl = null;
      }
    },
  };

  const xhrPatch = {
    done: false,
    install() {
      if (this.done) return;
      const proto = XMLHttpRequest.prototype;
      const textDesc = Object.getOwnPropertyDescriptor(proto, 'responseText');
      const respDesc = Object.getOwnPropertyDescriptor(proto, 'response');
      const nativeOpen = proto.open;
      if (!textDesc?.get || !respDesc?.get || typeof nativeOpen !== 'function') return warn('quality_patch');
      const pages = new WeakMap();
      const urls = new WeakMap();
      const cache = new WeakMap();
      const filtered = (xhr, value) => {
        if (settings.off || chatRoute()) return value;
        const page = pages.get(xhr);
        if (page && (page.state !== progress || page.path !== location.pathname)) return value;
        if (xhr.readyState === 4 && (page || GRAPHQL.test(urls.get(xhr) ?? ''))) return tailoredXhr(xhr, urls.get(xhr), value);
        if (typeof value !== 'string' || !live() || xhr.readyState !== 4) return value;
        const url = urls.get(xhr);
        if (!url || !/^https:\/\/video\.twimg\.com\/(?:ext_tw_video|amplify_video|tweet_video)\/\d+\/[^?#]+\.m3u8(?:[?#]|$)/i.test(url)) return value;
        const hit = cache.get(xhr);
        if (hit?.source === value && hit.quality === settings.quality) return hit.out;
        let out = value;
        try {
          if (!hit) rememberQualities(url, value);
          // not needed once the hls.js player is reachable
          if (!hlsReachable) out = pickVariant(value, settings.quality);
        } catch (e) { warn('quality_apply', e); }
        cache.set(xhr, { source: value, quality: settings.quality, out });
        return out;
      };
      const wrappers = {
        open(method, url, ...rest) {
          try { urls.set(this, String(url)); } catch { /* non-string URL */ }
          if (!settings.off && !chatRoute()) xSearch.learn(method, urls.get(this));
          const result = nativeOpen.call(this, method, url, ...rest);
          pages.delete(this);
          repeatSeen.delete(this);
          tailoredSeen.delete(this);
          if (FEED_PAGE.test(urls.get(this)) && live()) {
            const page = { state: progress, path: location.pathname };
            pages.set(this, page);
            this.addEventListener('loadstart', () => {
              if (pages.get(this) !== page || page.state !== progress) return;
              const finish = trackPage();
              this.addEventListener('loadend', () => finish(this.status), { once: true });
            }, { once: true });
          }
          return result;
        },
        get responseText() { return filtered(this, textDesc.get.call(this)); },
        get response() { return filtered(this, respDesc.get.call(this)); },
      };
      Object.defineProperty(proto, 'open', { ...Object.getOwnPropertyDescriptor(proto, 'open'), value: wrappers.open });
      Object.defineProperty(proto, 'responseText', { ...textDesc, get: Object.getOwnPropertyDescriptor(wrappers, 'responseText').get });
      Object.defineProperty(proto, 'response', { ...respDesc, get: Object.getOwnPropertyDescriptor(wrappers, 'response').get });
      this.done = true;
    },
  };
  xhrPatch.install();

  // Another x.com tab changed the saved choices (tags, Less words, hidden
  // creators, mix): take them on here at once.
  // Saved choices removed (Clear Tailored data in another tab, or the site's
  // data cleared): forget everything here too.
  addEventListener('storage', (e) => {
    if (!tailored.ready || (e.key !== null && e.key !== TAILORED_KEY && e.key !== TASTE_PROFILES_KEY)) return;
    if (e.key !== TASTE_PROFILES_KEY) {
      if (e.newValue === null && !readJSON(localStorage, TAILORED_KEY)) {
        if (tailored.activeProfile === BRANCH) tailored.leaveBranch();
        tailored.forget();
        return;
      }
      tailored.syncSaved();
    }
    try { ui.refreshTaste(); } catch { /* the UI isn't built yet */ }
  });

  // Video quality, main path: set the level on the video's hls.js instance,
  // found through its React fiber. Applies immediately.
  let hlsReachable = false;
  const hlsFound = new WeakMap();
  const hlsTried = new WeakMap();
  const isHls = (o) => !!o && typeof o === 'object' && Array.isArray(o.levels) && 'currentLevel' in o && typeof o.loadSource === 'function';
  function scan(o, depth, seenObjs) {
    if (!o || typeof o !== 'object' || seenObjs.has(o) || o instanceof Node || o === window) return null;
    seenObjs.add(o);
    if (isHls(o)) return o;
    if (!depth) return null;
    let n = 0;
    for (const k of Object.keys(o)) {
      if (++n > 60 || k === 'return' || k === 'child' || k === 'sibling' || k === '_owner') continue;
      let v;
      try { v = o[k]; } catch { continue; }
      const hit = scan(v, depth - 1, seenObjs);
      if (hit) return hit;
    }
    return null;
  }
  function findHls(video) {
    if (!(video instanceof HTMLVideoElement)) return null;
    const known = hlsFound.get(video);
    if (known && (!('media' in known) || known.media === video)) return known;
    if (Date.now() - (hlsTried.get(video) ?? 0) < 2000) return null;
    hlsTried.set(video, Date.now());
    try {
      const seenObjs = new Set();
      const own = scan(video, 1, seenObjs);
      if (own) return remember(video, own);
      let f = fiberOf(video);
      for (let i = 0; f && i < 40; i++, f = f.return) {
        const candidates = [f.memoizedProps, f.stateNode instanceof Node ? null : f.stateNode];
        for (let h = f.memoizedState, j = 0; h && typeof h === 'object' && j < 30; h = h.next, j++) candidates.push(h.memoizedState);
        for (const c of candidates) {
          const hls = scan(c, 3, seenObjs);
          if (hls && (!hls.media || hls.media === video)) return remember(video, hls);
        }
      }
    } catch (e) { warn('player_lookup', e); }
    return null;
  }
  function remember(video, hls) {
    hlsFound.set(video, hls);
    if (!hlsReachable) { hlsReachable = true; diag.ev('playback.player_found'); }
    return hls;
  }
  const levelsOf = (hls) => hls.levels.map((l, i) => ({
    i, height: (l.width && l.height ? Math.min(l.width, l.height) : l.height) || 0, bandwidth: l.bitrate || 0,
  }));
  // Temporary Auto belongs to this clip only. Keep the user's preference.
  let qualityRescue = null;
  const rescued = v => !!v && qualityRescue?.video === v && qualityRescue.id === currentTweetId();
  function rescueQuality(v) {
    if (!live() || document.hidden || settings.quality === 'auto' || rescued(v) || currentVideo() !== v) return false;
    const hls = findHls(v);
    if (!hls || hls.levels.length < 2) return false;
    const op = diag.op('recovery.quality', { attempt: 1 });
    try {
      qualityRescue = { video: v, id: currentTweetId() };
      applyQuality(v);
      // A decoder error needs the HLS media attachment rebuilt. Do not replace X's source.
      if (v.error?.code === 3 && typeof hls.recoverMediaError === 'function') hls.recoverMediaError();
      const before = v.currentTime;
      op.confirm(() => {
        if (!live() || !rescued(v) || currentVideo() !== v) return op.end('canceled', { reason: 'left' });
        return v.readyState >= 2 && v.currentTime > before + 0.01;
      }, 5000);
      toast('Trying Auto quality for this clip', '', 'bars');
      return true;
    } catch (err) {
      qualityRescue = null;
      op.end('failed', { reason: 'error', err });
      return false;
    }
  }
  // Returns false when the player is not reachable.
  function applyQuality(v) {
    const hls = findHls(v);
    if (!hls) return false;
    const levels = levelsOf(hls);
    if (levels.length < 2) return true;
    let want = -1;
    if (settings.quality !== 'auto' && !rescued(v)) {
      want = choose([...levels].sort((a, b) => (b.height - a.height) || (b.bandwidth - a.bandwidth)), settings.quality).i;
    }
    const now = typeof hls.manualLevel === 'number' ? hls.manualLevel : (hls.autoLevelEnabled ? -1 : hls.currentLevel);
    if (now === want) return true;
    // currentLevel drops what is buffered and the picture blanks for a moment
    // (the flash on each new clip): loadLevel switches at the next segment.
    if ('loadLevel' in hls) hls.loadLevel = want; // never a flush: a flush mid-load could leave the picture blank
    else hls.currentLevel = want;
    diag.ev('playback.quality', { from: now, to: want, started: v.readyState >= 2 });
    return true;
  }
  // Available heights and the one playing, for the menu.
  function qualityInfo() {
    const v = currentVideo();
    const hls = findHls(v);
    let heights;
    let playing = v && v.videoWidth ? Math.min(v.videoWidth, v.videoHeight) : 0;
    if (hls?.levels?.length) {
      const levels = levelsOf(hls);
      heights = [...new Set(levels.map((l) => l.height).filter(Boolean))].sort((a, b) => b - a);
      const cur = levels[hls.currentLevel];
      if (cur?.height) playing = cur.height;
    } else {
      heights = currentQualities();
    }
    return { heights, playing, live: !!hls };
  }

  // Opening the feed

  // The post owning a video, from its timestamp link (quoted post if inside one).
  function postFor(video) {
    if (inChat(video)) return null;
    const article = video.closest('article, [role="article"], [data-testid="tweet"]');
    if (!article) {
      // Some native players are inside a plain card. Resolve the nearest
      // unambiguous status link before falling back to a standalone post URL.
      for (let node = video; node && node !== document.body && !node.matches('main, [role="main"]'); node = node.parentElement) {
        const links = [...node.querySelectorAll('a[href*="/status/"]')];
        const owner = node.closest('a[href*="/status/"]');
        if (owner) links.unshift(owner);
        const posts = links.map(a => a.getAttribute('href')?.match(statusPath)).filter(Boolean);
        if (posts.length) return posts.every(m => m[2] === posts[0][2]) ? { user: posts[0][1], id: posts[0][2] } : null;
      }
      const route = location.pathname.match(statusPath);
      return route ? { user: route[1], id: route[2] } : null;
    }
    const quote = video.closest('[data-testid="quoteTweet"], div[role="link"]');
    const scope = quote && article.contains(quote) ? quote : article;
    const links = [...scope.querySelectorAll('a[href*="/status/"]')];
    const own = links.find((a) => a.querySelector('time')) ?? links[0];
    const m = own?.getAttribute('href')?.match(statusPath);
    return m ? { user: m[1], id: m[2] } : null;
  }

  // Visible video closest to the vertical centre.
  function videoOnScreen() {
    if (chatRoute()) return null;
    const mid = innerHeight / 2;
    const dist = (r) => Math.abs((r.top + r.bottom) / 2 - mid);
    return [...document.querySelectorAll(X.player)]
      .map((v) => ({ v, r: v.getBoundingClientRect() }))
      .filter(({ r }) => r.width && r.height && r.bottom > 0 && r.top < innerHeight)
      .sort((a, b) => dist(a.r) - dist(b.r)).find(({ v }) => postFor(v))?.v;
  }

  // Posts removed by forget(), restored on exit.
  let forgotten = [];
  // X fetches the feed list only when it has to load the first post itself,
  // so remove that post and its cached lists from state.
  function forget(state, id) {
    const tweets = state.entities?.tweets?.entities;
    if (tweets?.[id]) {
      forgotten.push({ id, entity: tweets[id] });
      delete tweets[id];
    }
    if (state.urt) for (const key of X.timelineKeys(id)) if (key in state.urt) delete state.urt[key];
  }

  const viewerUrl = (user, id, mode) =>
    `/${user}/status/${id}/mediaViewer?currentTweet=${id}&currentTweetUser=${user}${mode === 'creator' ? '&mode=profile&source=profile' : ''}`;

  // pushState + popstate makes X's router navigate without a reload.
  // (The rebuilt client's router follows pushState itself.)
  function navigate(url, replace) {
    history[replace ? 'replaceState' : 'pushState']({}, '', url);
    if (rebuiltClient() && !getState()) return;
    refreshDimensions();
    dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }

  // Rebuilt client: its creator feed also needs X's profile-viewer switch, read
  // from the router's featureSwitches (found from the feed's React fiber).
  function rebuiltCreatorOn() {
    const start = feedEl() ?? document.querySelector('[data-immersive-viewer]');
    for (let f = fiberOf(start), n = 0; f && n < 3000; f = f.return, n++) {
      const fs = f.memoizedProps?.router?.options?.context?.featureSwitches;
      if (typeof fs?.isTrue !== 'function') continue;
      if (fs.isTrue(X.profileFlag)) return;
      const isTrue = fs.isTrue;
      fs.isTrue = function (name) { return name === X.profileFlag || isTrue.call(this, name); };
      return;
    }
    warn('rebuilt_switch');
  }

  // Enables the width patch and switches. Returns the state, or null on failure.
  function prepare(mode, state = getState()) {
    if (!state && rebuiltClient()) {
      if (mode === 'creator') try { rebuiltCreatorOn(); } catch (e) { warn('rebuilt_switch', e); }
      active = true;
      return {}; // nothing to forget: X keys its feed by the address
    }
    if (!state) {
      toast('X has changed: app state not found · reload X and retry', 'React root / Redux store not found');
      return null;
    }
    try {
      width.on();
      flags.on(state.featureSwitch, flagsFor(mode));
    } catch (e) {
      if (!inViewer()) width.off();
      toast('X has changed: feed switch not found · reload X and retry', e.message);
      return null;
    }
    active = true;
    return state;
  }

  // Reports if the feed did not open.
  function verify(post) {
    setTimeout(() => {
      if (location.pathname === `/${post.user}/status/${post.id}`) toast('X sent you back to the post · reload X and retry', 'the screen width check may have changed');
    }, 5000);
  }

  function originalVideoPost(post, state) {
    const tweets = state?.entities?.tweets?.entities;
    const wrapper = tweets?.[post.id];
    const legacy = wrapper?.legacy ?? wrapper;
    const nested = (legacy?.retweeted_status_result ?? wrapper?.retweeted_status_result)?.result;
    const original = nested?.tweet ?? nested;
    const id = original?.rest_id ?? legacy?.retweeted_status_id_str ?? wrapper?.retweeted_status_id_str ?? wrapper?.retweeted_status;
    if (!/^\d+$/.test(id ?? '')) return post;
    const entity = original ?? tweets[id];
    const userResult = entity?.core?.user_results?.result;
    const uid = entity?.user ?? entity?.legacy?.user_id_str ?? entity?.user_id_str;
    const user = userResult?.core?.screen_name ?? userResult?.legacy?.screen_name ?? state.entities.users?.entities?.[uid]?.screen_name;
    return /^\w{1,15}$/.test(user ?? '') ? { user, id: String(id) } : post;
  }

  // Carry one playhead through a viewer handoff, including a full page load.
  const RESUME_KEY = 'x-scroll-mode:resume';
  let resume;
  try {
    const saved = sessionStorage.getItem(RESUME_KEY);
    if (saved) {
      sessionStorage.removeItem(RESUME_KEY);
      if (inViewer()) resume = JSON.parse(saved);
    }
  } catch { /* storage can be unavailable */ }
  function resumePlayback() {
    if (!resume) return;
    const id = currentTweetId();
    if (!Number.isFinite(resume.time) || !Number.isFinite(resume.duration) || !(Date.now() < resume.until) || (id && id !== resume.id)) { resume = null; return; }
    if (!id) return;
    const v = currentVideo();
    if (!v || v.readyState < 1 || !Number.isFinite(v.duration) || !v.duration) return;
    const media = X.mediaIdInUrl.exec(v.currentSrc)?.[1];
    if ((resume.media && media && resume.media !== media) || Math.abs(v.duration - resume.duration) > 1) return;
    if (v.seeking) return;
    const time = resume.time;
    resume = null;
    if (time > 0 && time < v.duration && v.currentTime < 2 && Math.abs(v.currentTime - time) > 0.25) {
      clipEnd.seekAt = performance.now();
      v.currentTime = time;
    }
  }

  let openingFeed = false;
  async function open(mode = settings.feed, video = videoOnScreen()) {
    if (chatRoute() || inChat(video)) return;
    if (openingFeed) return diag.ev('action.blocked', { action: 'open', reason: 'busy' });
    const op = diag.op('feed.open', { to: FEEDS.includes(mode) ? mode : undefined }, { key: 'feed' });
    if (!video) {
      op.end('failed', { reason: 'no_clip' });
      ui.nudgeStart();
      return toast('Scroll a video into view first');
    }
    let post = postFor(video);
    if (!post) { op.end('failed', { reason: 'no_clip' }); return toast('Couldn’t find this video’s post · reload X and retry', 'no status link in the post'); }
    const player = video.matches('video') ? video : [...video.querySelectorAll('video')].find(v => {
      const r = v.getBoundingClientRect();
      return r.right > 0 && r.left < innerWidth && r.width && r.height;
    });
    const playhead = player && player.currentTime > 0 && Number.isFinite(player.duration) && !player.ended ?
      { id: post.id, time: player.currentTime, duration: player.duration, media: X.mediaIdInUrl.exec(player.currentSrc)?.[1], until: Date.now() + 15000 } : null;
    const from = location.href;
    let available = getState();
    if (!available && !rebuiltClient()) {
      openingFeed = true;
      try {
        for (let attempt = 0; attempt < 6 && !available; attempt++) {
          await later(100);
          if (location.href !== from) return op.end('canceled', { reason: 'left' });
          available = getState();
        }
      } finally { openingFeed = false; }
    }
    if (!available && !inViewer() && !rebuiltClient()) {
      op.end('canceled', { reason: 'handoff', via: 'url' }); // a page load: confirmed (or not) by the next page's log
      if (playhead) {
        try { sessionStorage.setItem(RESUME_KEY, JSON.stringify(playhead)); } catch { /* open without resume */ }
      }
      location.assign(viewerUrl(post.user, post.id, mode));
      return;
    }
    const state = prepare(mode, available);
    if (!state) return op.end('failed', { reason: 'prepare' });
    post = originalVideoPost(post, state);
    resume = playhead && { ...playhead, id: post.id };
    forget(state, post.id);
    repeats.newFeed();
    navigate(viewerUrl(post.user, post.id, mode));
    openedHere = true;
    op.confirm(() => inViewer() && !!feedEl(), 5000, 100, () => mediaSync());
    verify(post);
  }

  // Leave the feed: back to where it was opened, or to the current post after
  // a reload inside the feed.
  let openedHere = false;
  function close() {
    const op = diag.op('viewer.close', {}, { key: 'feed' });
    op.confirm(() => !inViewer(), 3000);
    if (openedHere) { openedHere = false; return history.back(); }
    const post = currentPost();
    if (post) navigate(`/${post.user}/status/${post.id}`);
    else if (inViewer()) navigate(location.pathname.replace(/\/mediaViewer\/?$/i, ''));
    else op.end('failed', { reason: 'no_clip' });
  }

  // Resolve only the visible slide. Reject ambiguous owners instead of
  // sending a reaction to the entry post or to a quoted post.
  function visiblePost() {
    const video = currentVideo();
    if (!video) return null;
    if (tickView?.owner?.video === video) return tickView.owner.post;
    const slide = slideAround(video);
    if (!slide) return null;
    const links = [...slide.querySelectorAll('a[href*="/status/"]')].filter(a =>
      a.origin === location.origin && !a.closest('[data-testid="quoteTweet"], [data-quoted-tweet]') && !inChat(a));
    const timed = links.filter(a => a.querySelector('time'));
    const matches = (timed.length ? timed : links).map(a => a.pathname.match(statusPath)).filter(Boolean);
    const ids = new Set(matches.map(m => m[2]));
    const tagged = video.closest('[data-tweet-id], [data-post-id]');
    const tag = tagged && slide.contains(tagged) && (tagged.dataset.tweetId || tagged.dataset.postId);
    if (/^\d+$/.test(tag)) ids.add(tag);
    // Relay can supply the post on the player even before links have mounted.
    let tweet;
    for (let f = fiberOf(video), n = 0; f && n < 32; f = f.return, n++) {
      if (f.stateNode === slide.parentElement) break;
      const p = f.memoizedProps;
      const raw = p?.tweet ?? p?.post ?? p?.tweetResult?.result ?? p?.tweet_results?.result;
      const t = raw?.tweet ?? raw;
      const id = t?.rest_id ?? t?.id_str ?? p?.tweetId;
      if (typeof id !== 'string' || !/^\d+$/.test(id)) continue;
      ids.add(id);
      if (t?.rest_id || t?.id_str) { tweet = t; break; }
    }
    if (ids.size !== 1) return null;
    const [id] = ids;
    const item = tailored.pool?.get(id);
    tweet ??= item?.result?.tweet ?? item?.result;
    const author = tweet?.core?.user_results?.result;
    const user = matches.find(m => m[1] !== 'i')?.[1] ?? author?.core?.screen_name ??
      author?.legacy?.screen_name ?? (item?.handle || matches[0]?.[1]);
    const post = { id, user: /^\w{1,15}$/.test(user ?? '') ? user : undefined, slide, tweet };
    if (tickView) tickView.owner = { video, post };
    return post;
  }
  function visibleTweet(id) {
    if (!id || !inViewer() || !feedEl()?.matches(X.feeds.rebuilt)) return null;
    const post = visiblePost();
    if (post?.id !== id) return null;
    if (post.tweet?.legacy || post.tweet?.full_text) return post.tweet;
    const text = post.slide.querySelector('[data-testid="tweetText"], [data-tweet-text]')?.textContent ?? '';
    return { id_str: id, full_text: text, user_id_str: post.tweet?.core?.user_results?.result?.rest_id };
  }
  function currentPost() {
    if (inViewer() && feedEl()?.matches(X.feeds.rebuilt)) {
      const post = visiblePost();
      return post?.user ? { id: post.id, user: post.user } : null;
    }
    const id = currentTweetId() || location.pathname.match(statusPath)?.[2];
    if (!id) return null;
    const state = getState();
    const t = state?.entities?.tweets?.entities?.[id] ?? visibleTweet(id);
    const uid = t?.user ?? t?.user_id_str ?? t?.core?.user_results?.result?.rest_id;
    let user = state?.entities?.users?.entities?.[uid]?.screen_name ?? t?.core?.user_results?.result?.legacy?.screen_name;
    if (!user) {
      const link = slideOf(currentVideo())?.querySelector(`a[href*="/status/${id}"]`);
      user = link?.getAttribute('href')?.match(statusPath)?.[1];
    }
    if (!user && id === location.pathname.match(statusPath)?.[2]) user = location.pathname.match(statusPath)[1];
    if (!user && id === currentTweetId()) user = params().get('currentTweetUser');
    return user && /^\w{1,15}$/.test(user) ? { id, user } : null; // a real handle only, never a crafted path from the URL
  }

  // Strip the trailing media link. Long posts mark bold and italic ranges in code points.
  function postRuns(id) {
    const t = getState()?.entities?.tweets?.entities?.[id] ?? visibleTweet(id);
    const note = t?.note_tweet?.note_tweet_results?.result ?? t?.legacy?.note_tweet?.note_tweet_results?.result ?? (t?.note_tweet?.text ? t.note_tweet : null);
    const cps = Array.from(note?.text ?? t?.full_text ?? t?.legacy?.full_text ?? t?.text ?? '');
    const marks = new Array(cps.length).fill(0);
    for (const tag of note?.richtext?.richtext_tags ?? note?.richtext_tags ?? []) {
      const types = tag?.richtext_types ?? [];
      const m = (types.includes('Bold') ? 1 : 0) | (types.includes('Italic') ? 2 : 0);
      for (let k = Math.max(0, tag.from_index | 0); k < Math.min(cps.length, tag.to_index | 0); k++) marks[k] |= m;
    }
    const runs = [];
    cps.forEach((c, k) => (runs.at(-1)?.m === marks[k] ? (runs.at(-1).text += c) : runs.push({ text: c, m: marks[k] })));
    // links in full, the media link dropped
    const urls = note?.entity_set?.urls ?? t?.entities?.urls ?? t?.legacy?.entities?.urls ?? [];
    const media = X.mediaOf(t);
    for (const r of runs) {
      for (const u of urls) if (u?.url && u.expanded_url) r.text = r.text.split(u.url).join(u.expanded_url.replace(/^https?:\/\/(www\.)?/, ''));
      for (const m of media) if (m?.url) r.text = r.text.split(m.url).join('');
      r.text = r.text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    }
    if (runs.length) {
      runs.at(-1).text = runs.at(-1).text.replace(/\s*https:\/\/t\.co\/\w+\s*$/, '').trimEnd();
      runs[0].text = runs[0].text.trimStart();
    }
    return runs.filter((r) => r.text).map((r) => ({ text: r.text, b: !!(r.m & 1), i: !!(r.m & 2) }));
  }

  // A post's author handle and avatar from X's state.
  function postAuthor(id) {
    const state = getState();
    const t = state?.entities?.tweets?.entities?.[id] ?? visibleTweet(id);
    const uid = t?.user ?? t?.user_id_str ?? t?.core?.user_results?.result?.rest_id;
    const u = state?.entities?.users?.entities?.[uid];
    const res = t?.core?.user_results?.result;
    return {
      user: u?.screen_name ?? res?.legacy?.screen_name ?? res?.core?.screen_name ?? currentPost()?.user,
      avatar: u?.profile_image_url_https ?? res?.legacy?.profile_image_url_https ?? res?.avatar?.image_url ?? '',
    };
  }

  // Switch between related and creator feeds, starting from the current video.
  // Returns false when the feed could not be switched.
  function switchFeed(mode, reload = false) {
    if (!FEEDS.includes(mode)) return false;
    const from = feedNow();
    const op = diag.op('feed.switch', { from, to: mode }, { key: 'feed' });
    settings.feed = mode;
    if (from === 'tailored' && mode !== from) tailored.finish('exit');
    if (mode !== 'creator') mainFeed = mode;
    saveSettings();
    ui.syncFeed();
    if (!inViewer() || (from === mode && !reload)) { op.end('succeeded', { reason: 'noop' }); return true; } // the setting only
    const post = currentPost();
    if (!post) { op.end('failed', { reason: 'no_clip' }); toast('Couldn’t identify this video · reopen the post', 'no currentTweet / author'); return false; }
    const state = prepare(mode);
    if (!state) { op.end('failed', { reason: 'prepare' }); return false; }
    hopUntil = Date.now() + 1500;
    // X builds the feed once per visit: go to the post and back.
    navigate(`/${post.user}/status/${post.id}`, true);
    setTimeout(() => {
      if (settings.off || location.pathname !== '/' + post.user + '/status/' + post.id || op.done) {
        hopUntil = 0;
        return op.end('canceled', { reason: 'left' });
      }
      forget(state, post.id);
      repeats.newFeed();
      navigate(viewerUrl(post.user, post.id, mode), true);
      hopUntil = 0;
      toast(mode === 'creator' ? `@${post.user}’s videos` : mode === 'tailored' ? 'Tailored · requesting clips' : 'Algorithmic · X’s order', '', mode);
      // confirmed when the viewer is back with the asked feed's address and a feed in it
      op.confirm(() => inViewer() && (urlMode() === 'creator') === (mode === 'creator') && !!feedEl(), 4000, 100, () => mediaSync());
      verify(post);
    }, 80);
    return true;
  }

  // Started late inside the feed: X built the page without our switches (it
  // shows the post, or a viewer without the feed). Once X's store is up,
  // switch on and go to the post and back, as switchFeed does.
  function reopenLateFeed() {
    const url = new URL(lateFeed);
    lateFeed = null;
    const q = url.searchParams;
    const m = url.pathname.match(statusPath);
    const fromQuery = /^\d+$/.test(q.get('currentTweet') ?? '') && /^\w{1,15}$/.test(q.get('currentTweetUser') ?? '');
    const id = fromQuery ? q.get('currentTweet') : m?.[2];
    const user = fromQuery ? q.get('currentTweetUser') : m?.[1];
    if (!id || !user || !m) return;
    const mode = q.get('mode') === 'profile' ? 'creator' : 'related';
    let tries = 0;
    const wait = setInterval(() => {
      if (settings.off || chatRoute()) return clearInterval(wait);
      if (!getState() && ++tries < 60) return; // up to 15 s
      clearInterval(wait);
      if (!location.pathname.includes(`/status/${m[2]}`)) return; // moved on meanwhile
      if (inViewer() && document.querySelector(X.feed)) return; // X managed on its own
      const state = prepare(mode);
      if (!state) return;
      hopUntil = Date.now() + 1500;
      navigate(`/${user}/status/${id}`, true);
      setTimeout(() => {
        if (settings.off || location.pathname !== '/' + user + '/status/' + id) { hopUntil = 0; return; }
        forget(state, id);
        repeats.newFeed();
        navigate(viewerUrl(user, id, mode), true);
        hopUntil = 0;
        verify({ user, id });
      }, 80);
    }, 250);
  }

  // On leaving the feed, refresh the width before X renders the new page.
  // The popstate listener below is added before X's router, so Back/Forward
  // into the feed can re-enable it in time.
  let viewerBefore = inViewer();
  let lastClip = null; // { user, id } of the clip on screen, kept for Back
  let routeKind = '';
  function addressChanged() {
    const now = inViewer();
    const kind = now ? 'viewer' : statusPath.test(location.pathname) ? 'post' : location.pathname === '/home' ? 'home' : location.pathname.startsWith('/search') ? 'search' : 'other';
    if (kind !== routeKind) { routeKind = kind; diag.ev('lifecycle.route', { page: kind }); }
    if (viewerBefore && !now && width.original && !chatRoute() && !hopping()) refreshDimensions();
    if (chatRoute()) { hopUntil = 0; lastClip = null; }
    if (now && live() && currentTweetId() && currentTweetId() !== lastClip?.id) {
      const post = currentPost();
      if (post?.user) lastClip = post;
    }
    viewerBefore = now;
  }
  for (const name of ['pushState', 'replaceState']) {
    const original = history[name];
    history[name] = function (...args) {
      const result = original.apply(this, args);
      try { addressChanged(); } catch { /* keep X's navigation working */ }
      return result;
    };
  }

  // Back out of the feed (browser Back, X's close, V): land on the post of
  // the clip you were watching, not on the page the feed was opened from.
  addEventListener('popstate', () => {
    const left = viewerBefore && !inViewer() && active && !hopping() && !settings.off ? lastClip : null;
    addressChanged();
    if (left && !chatRoute() && location.pathname.match(statusPath)?.[2] !== left.id) {
      lastClip = null;
      const destination = location.href;
      setTimeout(() => {
        if (!settings.off && !chatRoute() && location.href === destination) navigate('/' + left.user + '/status/' + left.id);
      });
    }
    if (active && live() && !rebuiltClient()) {
      try {
        width.on();
        refreshDimensions();
        const fs = getState()?.featureSwitch;
        if (fs) flags.on(fs, flagsFor(urlMode()));
      } catch (e) { warn('reopen_feed', e); }
    }
    queueMicrotask(safeTick);
  });

  // Inside the feed

  // The visible feed (an old one can linger briefly after a switch).
  // Share DOM reads only within a single synchronous viewer tick.
  // A click, scroll or subsequent tick always resolves the live slide again.
  let tickView = null;
  function feedEl() {
    if (tickView?.feed?.isConnected) return tickView.feed;
    const feed = findFeed();
    if (tickView) tickView.feed = feed;
    return feed;
  }
  function findFeed() {
    const all = document.querySelectorAll(X.feed);
    if (all.length < 2) return all[0] ?? null;
    let best = null;
    let area = -1;
    for (const f of all) {
      const r = f.getBoundingClientRect();
      const a = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) * Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
      if (a > area) { area = a; best = f; }
    }
    return best;
  }
  const feedVideos = () => [...(feedEl()?.querySelectorAll('video') ?? [])];

  // X's feed component; adjustFocusBy(±1) is what X's keyboard handler calls.
  function xPager(feed) {
    let f = fiberOf(feed);
    for (let n = 0; f && n < 40; f = f.return, n++) {
      const node = f.stateNode;
      if (node && !(node instanceof Node) && typeof node.adjustFocusBy === 'function') {
        return node;
      }
    }
    return null;
  }

  // On the last loaded video.
  function atEnd(feed = feedEl()) {
    if (!feed) return false;
    const h = feed.clientHeight || innerHeight;
    return Math.round(feed.scrollTop / h) >= Math.round(feed.scrollHeight / h) - 1;
  }
  // A failed forward gesture can offer one user-initiated continuation.
  // Never reseed on a timer or change profile, feed preference or Creator handoff.
  function atTail(t) {
    return !!t && live() && feedNow() === 'related' && t.feed === feedEl() &&
      t.id === currentTweetId() && t.path === location.pathname && atEnd(t.feed);
  }
  function canContinue() {
    return atTail(tail) && !document.hidden && !onboard.blocking() && !progress.pending &&
      !progress.failed && performance.now() - Math.max(tail.at, progress.changed) > 1800 &&
      currentPost()?.id === tail.id && !!currentVideo();
  }
  function continueFeed() {
    if (!canContinue()) return;
    const post = currentPost();
    const op = diag.op('feed.continue', { source:'click' }, { key:'feed' });
    const state = prepare('related');
    if (!state) return op.end('failed', { reason:'prepare' });
    const old = tail.feed;
    const epoch = inputEpoch;
    const path = '/' + post.user + '/status/' + post.id + '/mediaViewer';
    try {
      forget(state, post.id);
      repeats.newFeed();
      navigate(viewerUrl(post.user, post.id, 'related'), true);
    } catch (err) {
      op.end('failed', { reason:'error', err });
      return toast('Feed stopped · reopen this post to continue', '', 'warn');
    }
    const start = performance.now();
    op.confirm(() => {
      if (!live() || location.pathname !== path || feedNow() !== 'related' || epoch !== inputEpoch ||
          currentTweetId() !== post.id) return op.end('canceled', { reason:'left' });
      const feed = feedEl();
      if (!progress.failed && feed && (feed !== old || feed.scrollTop < 2) && !atEnd(feed) && !progress.pending) return true;
      if (progress.failed || performance.now() - start > 6000) {
        op.end('failed', { reason:'limit' });
        toast('No more clips available right now');
      }
      return false;
    }, 7000, 120, () => step(1, 'click'));
  }
  let creatorDoneAt = 0;
  function creatorDone() {
    if (Date.now() - creatorDoneAt < 3000) return;
    creatorDoneAt = Date.now();
    switchFeed(mainFeed);
  }
  // Creator feed: last video ended or looped.
  const ending = { video: null, t: 0 };
  function checkCreatorEnd() {
    const v = currentVideo();
    if (!v || urlMode() !== 'creator') { ending.video = null; return; }
    const d = v.duration;
    const t = v.currentTime;
    const looped = ending.video === v && isFinite(d) && d > 2 && ending.t > d - 1 && t < 1;
    ending.video = v;
    ending.t = t;
    if ((v.ended || looped) && atEnd()) creatorDone();
  }

  function multiVideoSlide() {
    const id = currentTweetId();
    if (tailored.pool?.get(id)?.media?.length > 1 ||
        X.mediaOf(getState()?.entities?.tweets?.entities?.[id]).filter(m => m.type === 'video').length > 1) return true;
    const active = currentVideo();
    return !!active && centeredTwins(active) > 0;
  }

  function useCachedFeed() {
    return live() && feedNow() === 'tailored' && tailored.ready && !progress.ranked &&
      !progress.pending && !progress.cacheFailed && !onboard.blocking();
  }
  // Ranked arrivals can change the supply of new picks, never the viewer's past.
  function hasHistory(dir) {
    return feedNow() === 'tailored' && !!(dir < 0 ? progress.back : progress.forward)?.length;
  }
  function slideSlot(feed) {
    return Math.round(feed.scrollTop / (feed.clientHeight || innerHeight));
  }
  function rememberSlide(post) {
    const state = progress;
    if (!post || state.moving && !state.moving.done) return;
    const previous = state.current;
    state.current = { ...post, slot: slideSlot(feedEl()) };
    if (!previous || previous.id === post.id) return;
    const back = state.back ??= [];
    const forward = state.forward ??= [];
    const returning = back.at(-1)?.id === post.id;
    if (returning) back.pop();
    else if (forward.at(-1)?.id === post.id) forward.pop();
    else forward.length = 0;
    const stack = returning ? forward : back;
    if (stack.length >= 100) stack.shift();
    stack.push(previous);
  }
  // X can reuse an existing feed without ever requesting a timeline. Keep
  // previous picks within this viewer visit, separate from browser history.
  function changedPlayer(video, old, source) {
    if (!video || video.readyState < 2 || video === old && video.currentSrc === source) return false;
    if (source && video.currentSrc === source) return false;
    const actual = X.mediaIdInUrl.exec(video.currentSrc)?.[1];
    if (!actual) return true;
    const expected = repeats.keysOf(currentTweetId()).filter(key => key.startsWith('m:'));
    return !expected.length || expected.some(key => key.match(/\d+$/)?.[0] === actual);
  }
  function finishMove(state, op) {
    state.moving = null;
    const queued = op.queued;
    if (!queued) return;
    queueMicrotask(() => {
      if (progress === state && live() && !document.hidden && !state.moving) step(queued.dir, queued.src);
    });
  }
  function cachedStep(dir, op, feed, historyOnly = false) {
    const url = location.href;
    const previousState = history.state;
    const before = feed.scrollTop;
    const slot = slideSlot(feed);
    const from = currentPost();
    if (!from || !/^\d+$/.test(from.id) || !/^\w{1,15}$/.test(from.user)) return false;
    const state = progress;
    const back = state.back ??= [];
    const forward = state.forward ??= [];
    const stack = dir < 0 ? back : forward;
    const opposite = dir < 0 ? forward : back;
    while (stack.length) {
      const clip = tailored.pool.get(stack.at(-1).id);
      if (!clip || !tailored.profile.hidden.has(clip.rec.creator)) break;
      stack.pop();
    }
    const item = !historyOnly && dir > 0 && !forward.length ? tailored.cachedPick(from.id) : null;
    const target = item ? { id: item.rec.id, user: item.handle } : stack.at(-1);
    if (!target || target.id === from.id) return false;
    // X already has this adjacent history entry. A URL change may only
    // relabel the old player, especially inside a fully loaded timeline.
    if (!item && target.slot === slot + dir && (dir < 0 ? slot > 0 : !atEnd(feed))) return false;
    const old = currentVideo();
    const src = old?.currentSrc;
    const oldTime = old?.currentTime;
    let start = performance.now();
    let reopened = false;
    const path = viewerUrl(target.user, target.id, 'tailored');
    // The route can change before the old picture leaves the screen.
    if (old) op.departing = { id: from.id, video: new WeakRef(old), src };
    try { navigate(path, true); }
    catch { state.cacheFailed = true; return false; }
    state.moving = op;
    const report = (video, recovery) => {
      const active = feedEl();
      diag.ev('nav.position', { from: slot, requested: slot + dir,
        actual: active && Math.round(active.scrollTop / (active.clientHeight || innerHeight)),
        postChanged: currentTweetId() !== from.id, mediaChanged: !!video && (video !== old || video.currentSrc !== src), recovery });
    };
    op.confirm(() => {
      if (reopened && hopping()) return false;
      // The rebuilt router publishes the target URL before replacing the
      // previous slide. Keep reactions locked until the new owner appears.
      if (progress === state && live() && feedNow() === 'tailored' && currentTweetId() !== target.id &&
          location.pathname === path.split('?')[0] && performance.now() - start < 1500) return false;
      if (progress !== state || !live() || feedNow() !== 'tailored' || currentTweetId() !== target.id) {
        state.moving = null;
        op.end('canceled', { reason: 'left' });
        return false;
      }
      const video = currentVideo();
      if (changedPlayer(video, old, src)) {
        if (opposite.length >= 100) opposite.shift();
        state.current = { ...target, slot: slideSlot(feedEl()) };
        opposite.push({ ...from, slot });
        if (!item) stack.pop();
        else {
          tailored.shown.add(from.id);
          tailored.shown.add(target.id);
          for (const key of item.media) tailored.shownMedia.add(key);
          tailored.recent = [...tailored.recent.slice(-19), item.rec];
          tailored.why.set(target.id, 'ranked');
          tailored.stats.ranked++;
          tailored.served++;
          ui.refreshTaste();
        }
        report(video, false);
        finishMove(state, op);
        return { via: 'url' };
      }
      // A healthy old stream continuing under the target URL is a stale route.
      const continuing = old && video === old && old.currentSrc === src && old.currentTime > oldTime + 1;
      if (performance.now() - start > (continuing ? 1200 : 4000)) {
        // X sometimes changes the address but keeps playing the original slide.
        // Repair that address without dispatching another router navigation.
        const unchanged = old && old.isConnected && feed === feedEl() && feed.contains(old) &&
          old.currentSrc === src && (!video || video === old) && Math.abs(feed.scrollTop - before) < 1;
        const retry = !!unchanged && !document.hidden && !onboard.blocking();
        const next = op.queued?.dir ?? dir;
        const edge = next < 0 ? slot === 0 : atEnd(feed);
        const exact = !item && next === dir;
        if (retry && !reopened && (edge || exact) && next === dir) {
          // A neighboring slot cannot stand in for a specific history entry.
          reopened = true;
          start = performance.now();
          report(video, true);
          const postPath = '/' + target.user + '/status/' + target.id;
          hopUntil = Date.now() + 1500;
          navigate(postPath, true);
          setTimeout(() => {
            if (state !== progress || op.done || location.pathname !== postPath) return;
            hopUntil = 0;
            navigate(path, true);
          }, 80);
          return false;
        }
        state.moving = null;
        op.end('timeout');
        const nativeRetry = retry && !edge && !exact;
        report(video, nativeRetry);
        if (unchanged) history.replaceState(previousState, '', url);
        if (reopened && unchanged && !item && stack.at(-1) === target) stack.pop();
        if (nativeRetry) step(next, 'recovery');
        else toast('Couldn’t load that pick · swipe to continue', '', 'warn');
      }
      return false;
    }, 10000, 100, () => mediaSync());
    return true;
  }

  // Next (1) / previous (-1) video. The scroll fallback steps by slot index.
  let inputEpoch = 0;
  for (const type of ['wheel', 'pointerdown']) addEventListener(type, () => { inputEpoch++; }, { capture: true, passive: true });
  function step(dir, src = '', settling = false) {
    const source = diagSource(src);
    if (onboard.blocking()) return diag.ev('action.blocked', { action: dir > 0 ? 'next' : 'previous', reason: 'onboarding' }); // the viewer never moves under the onboarding chooser or tour
    const manual = ['wheel', 'drag', 'key', 'click'].includes(src);
    if (clipEnd.pending) {
      if (manual && dir > 0) {
        clipEnd.pending.manual = src;
        return;
      }
      clipEnd.pending = null;
    }
    const moving = progress.moving;
    if (moving && !moving.done) {
      if (manual && !(moving.settling && dir > 0)) moving.queued = { dir, src };
      else diag.ev('action.blocked', { action: dir > 0 ? 'next' : 'previous', reason: 'busy' });
      return;
    }
    ++inputEpoch;
    const op = diag.op('nav.step', { dir, source, back: progress.back?.length ?? 0, forward: progress.forward?.length ?? 0 }, { key: 'nav' });
    op.settling = settling;
    const feed = feedEl();
    if (!feed) { op.end('failed', { reason: 'no_feed' }); return toast('The video feed wasn’t found · reopen the post', `no ${X.feed}`); }
    const height = feed.clientHeight || innerHeight;
    const adjacent = dir > 0 ? !atEnd(feed) : feed.scrollTop > height / 2;
    if (src !== 'recovery' && hasHistory(dir)) {
      if (cachedStep(dir, op, feed, true)) return;
    } else if (src !== 'recovery' && useCachedFeed()) {
      // Keep native carousel and drawer focus together when X has an adjacent slot.
      if (!(adjacent && (settling || commentsOpen || multiVideoSlide())) && cachedStep(dir, op, feed)) return;
    }
    if (dir > 0 && feedNow() === 'related' && atEnd(feed) && feed.scrollTop > 1 &&
        currentTweetId() && currentTweetId() !== location.pathname.match(statusPath)?.[2]) {
      if (!atTail(tail)) tail = { feed, path: location.pathname, id: currentTweetId(), at: performance.now() };
    } else tail = null;
    // end of creator feed: continue with related
    if (dir > 0 && urlMode() === 'creator' && atEnd(feed)) { op.end('canceled', { reason: 'handoff' }); return creatorDone(); }
    if (dir < 0 && feed.scrollTop < 2 && feed.scrollHeight > feed.clientHeight + 1) return op.end('canceled', { reason: 'limit' });
    repeats.pendingMove = { dir, user: !['auto-scroll', 'hidden creator', 'download'].includes(src), at: performance.now() };
    xUiGuard(true);
    const h = feed.clientHeight || innerHeight;
    const before = feed.scrollTop;
    const slot = Math.round(before / h);
    const top = clamp((slot + dir) * h, 0, Math.max(0, feed.scrollHeight - h));
    // Keep X’s focused slide in sync with the viewport when its pager is available.
    const p = xPager(feed);
    let via = p ? 'pager' : 'scroll';
    if (dir > 0 && !p && tail && atTail(tail)) return op.end('canceled', { reason: 'limit' });
    if ((!p || feed.scrollHeight > h + 1) && Math.abs(top - before) < 1) return op.end('canceled', { reason: 'limit' });
    const wasId = currentTweetId();
    const was = currentVideo();
    const wasSource = was?.currentSrc;
    const physical = feed.scrollHeight > h + 1;
    const started = performance.now();
    const state = progress;
    state.moving = op;
    op.confirm(() => {
      if (!live() || feed !== feedEl() || state !== progress) { op.end('canceled', { reason: 'left' }); return false; }
      const video = currentVideo();
      const id = currentTweetId();
      const postChanged = !!id && id !== wasId;
      const mediaChanged = !!video && (video !== was || video.currentSrc !== wasSource);
      const moved = postChanged || mediaChanged;
      const position = Math.round(feed.scrollTop / h);
      if (via === 'pager' && physical && Math.abs(top - before) > 1 && performance.now() - started > 400 &&
          !moved && position === slot && Math.abs(feed.scrollTop - before) < 1 && feed.clientHeight === h) {
        via = 'scroll';
        feed.scrollTo({ top, behavior: 'instant' });
        return false;
      }
      const confirmed = changedPlayer(video, was, wasSource) && (!physical || (position - slot) * dir > 0);
      if (confirmed || performance.now() - started >= 1500) {
        diag.ev('nav.position', { from: slot, requested: slot + dir, actual: position, postChanged, mediaChanged, recovery: src === 'recovery' });
      }
      if (confirmed) {
        finishMove(state, op);
        if (postChanged && feedNow() === 'tailored') rememberSlide(currentPost());
      }
      else if (performance.now() - started >= 1500) {
        op.end('timeout');
        finishMove(state, op);
      }
      return confirmed ? { via } : false;
    }, 1500, 100, () => mediaSync());
    if (p) {
      try { p.adjustFocusBy(dir); return; }
      catch (e) { warn('pager_failed', e); via = 'scroll'; }
    }
    feed.scrollTo({ top, behavior: 'instant' });
  }

  // Pointer is over the feed or an overlay on it, excluding scrollable overlays.
  function onFeed(t, e) {
    const feed = feedEl();
    if (!feed) return false;
    return viewerTarget(t) && (feed.contains(t) || !!t.closest?.(X_UI));
  }

  // One wheel gesture moves one video; 180 ms of quiet ends a gesture.
  let wheelReady = true;
  let wheelQuiet;
  // While X's own overlay is showing (after a click on the video), a press
  // on one of its controls, or a wheel over one of its scrolling panels, is
  // X's alone: no swipe, no step, nothing behind it reacts.
  const X_UI = '[data-testid^="immersive-tweet-ui-content-container-"]';
  const X_CONTROL = 'a[href], button, [role="button"], [role="link"], [role="slider"], [role="menuitem"], [role="tab"], [role="checkbox"], input, textarea, select, label';
  const inDrawer = (t) => t instanceof Element && !!t.closest(X.drawer);
  const xUiShowing = () => !guardEl.isConnected && !stealthEl?.isConnected;
  const onXControl = (t) => xUiShowing() && t instanceof Element && !!t.closest(X_UI) && !!t.closest(X_CONTROL);
  function inXScroller(t, dy) {
    if (!xUiShowing() || !(t instanceof Element)) return false;
    const top = t.closest(X_UI);
    for (let n = t; top && n && n !== top.parentElement; n = n.parentElement) {
      const oy = getComputedStyle(n).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
        if (dy < 0 ? n.scrollTop > 0 : n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
      }
    }
    return false;
  }
  addEventListener('wheel', (e) => {
    if (!live() || e.ctrlKey) return;
    const t = origin(e);
    const feed = feedEl();
    if (ui.owns(t) || !feed || !(t instanceof Node) || inDrawer(t) || !onFeed(t, e) || inXScroller(t, e.deltaY)) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    // X can swallow vertical wheel events in a horizontal carousel.
    if (!clipEnd.pending && !(progress.moving && !progress.moving.done) && urlMode() !== 'creator' && !useCachedFeed() && !hasHistory(Math.sign(e.deltaY)) && !multiVideoSlide()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    clearTimeout(wheelQuiet);
    wheelQuiet = setTimeout(() => (wheelReady = true), 180);
    if (!wheelReady) return;
    wheelReady = false;
    step(e.deltaY > 0 ? 1 : -1, 'wheel');
  }, { capture: true, passive: false });

  // Mouse drag: up for next, down for previous.
  let swipe = null;
  let swallowClick = false;
  addEventListener('pointerdown', (e) => {
    swipe = null;
    if (!live() || e.pointerType !== 'mouse' || e.button !== 0) return;
    const t = origin(e);
    const feed = feedEl();
    if (ui.owns(t) || !feed || !(t instanceof Element) || inDrawer(t) || !onFeed(t, e) || onXControl(t)) return;
    // leave real controls alone
    if (t.closest(`a[href], button, [role="slider"], input, textarea, ${X.like}, ${X.bookmark}, ${X.repost}`)) return;
    swipe = { pointer: e.pointerId, x: e.clientX, y: e.clientY, feed, top: feed.scrollTop, id: currentTweetId(), moved: false };
  }, true);
  addEventListener('pointermove', (e) => {
    if (!swipe || !live() || !viewerTarget(origin(e)) || swipe.pointer !== e.pointerId || swipe.moved || Math.abs(e.clientY - swipe.y) < 10) return;
    swipe.moved = true;
    getSelection()?.removeAllRanges();
  }, true);
  addEventListener('pointerup', (e) => {
    const s = swipe;
    if (!s || s.pointer !== e.pointerId) return;
    swipe = null;
    if (!live() || !viewerTarget(origin(e))) return;
    const dy = e.clientY - s.y;
    if (Math.abs(dy) < 40 || Math.abs(dy) < Math.abs(e.clientX - s.x)) return;
    if (feedEl() === s.feed && Math.abs(s.feed.scrollTop - s.top) < 4 && currentTweetId() === s.id) step(dy < 0 ? 1 : -1, 'drag');
    swallowClick = true; // suppress the click that ends the drag
    setTimeout(() => (swallowClick = false), 50);
  }, true);
  addEventListener('click', (e) => {
    if (!swallowClick || !live() || !viewerTarget(origin(e))) return;
    swallowClick = false;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
  addEventListener('pointercancel', e => { if (swipe?.pointer === e.pointerId) swipe = null; }, true);
  addEventListener('blur', () => { swipe = null; inputEpoch++; });
  // block native drag of the video
  addEventListener('dragstart', (e) => {
    if (live() && e.target instanceof Node && feedEl()?.contains(e.target)) e.preventDefault();
  }, true);

  // Resolve the visible carousel pane before comparing playback readiness.
  function currentVideo() {
    const feed = feedEl();
    if (!feed) return null;
    // Resolve the video before its post on the rebuilt client.
    const id = feed.matches?.(X.feeds.rebuilt) ? null : currentTweetId();
    const cached = tickView?.clip;
    if (cached && cached.feed === feed && cached.video.isConnected && cached.id === id &&
        cached.top === feed.scrollTop && feed.contains(cached.video)) return cached.video;
    const bounds = feed.getBoundingClientRect();
    const mid = (Math.max(0, bounds.top) + Math.min(innerHeight, bounds.bottom)) / 2;
    const left = Math.max(0, bounds.left);
    const right = Math.min(innerWidth, bounds.right);
    const center = (left + right) / 2;
    let video = null, best = -1;
    for (const el of feed.querySelectorAll('video')) {
      const r = el.getBoundingClientRect();
      const width = Math.min(right, r.right) - Math.max(left, r.left);
      if (width <= 0 || r.top > mid || r.bottom < mid || r.bottom <= r.top) continue;
      const post = el.closest('article')?.querySelector('a[href*="/status/"] time')?.parentElement?.href?.match(/\/status\/(\d+)/)?.[1];
      if (post && id && post !== id) continue;
      const visible = width / Math.min(r.width, right - left);
      const score = visible + (r.left <= center && r.right >= center ? 2 : 0)
        + (el.readyState >= 2 ? 0.01 : 0) + (!el.paused && !el.ended ? 0.02 : 0);
      if (score > best) { video = el; best = score; }
    }
    if (tickView && video) tickView.clip = { feed, video, id, top: feed.scrollTop };
    return video;
  }
  function playRejected(v, err) {
    if (!live() || currentVideo() !== v || err?.name === 'AbortError') return;
    diag.ev('playback.play_rejected', { err });
    if (err?.name === 'NotAllowedError') toast('Playback blocked · Click Play to resume', '', 'play');
    else if (err?.name === 'NotSupportedError') toast('Video unavailable · Use Retry video', '', 'warn');
  }
  function togglePlay() {
    const v = currentVideo();
    if (!v) return;
    clipEnd.pending = null;
    if (v.paused) v.play().catch(err => playRejected(v, err));
    else { mediaWatch.userPaused(); v.pause(); }
  }
  function seekTo(seconds) {
    const v = currentVideo();
    if (!v || !isFinite(v.duration)) return;
    resume = null;
    const from = v.currentTime;
    clipEnd.seekAt = performance.now(); // a jump back from the end is not a loop
    v.currentTime = clamp(seconds, 0, Math.max(0, v.duration - 0.05));
    tailored.userSeek(from, v.currentTime);
    ui.syncProgress();
  }
  const seekBy = (s) => {
    const v = currentVideo();
    if (!v) return;
    resume = null;
    const from = v.currentTime;
    seekTo(from + s);
    diag.ev('playback.seek', { delta: s, t: v.currentTime, dur: v.duration });
  };

  // <clip-end> The end of a clip: Auto-scroll moves to the next one, Loop
  // plays it again; always one of the two. X's viewer loops its videos in more than one
  // way (the element's loop, its own restart, a stream that stalls on its last
  // frame), so an end is any of: 'ended', the element ended (polled), a jump
  // from the last 1.5 s to the start without a seek of ours, or the last half
  // second frozen while playing. One end, one action. While our controls are
  // on we set the element's loop (X may set it back; each tick fixes it); power
  // off gives X its own loop back. Every end and restart goes to the Debug log.
  const clipEnd = { video: null, t: 0, at: -Infinity, seekAt: -Infinity, touched: new Map(), near: false, done: null, stillT: -1, stillAt: 0, ignored: 0, feed: null, furthest: 0, behind: false };
  // Exactly one of two at a clip's end: Loop or Auto-scroll (a pick, not a toggle).
  // A clip you scrolled back up to stays: it loops, Auto-scroll never moves you on from it.
  const loopsNow = () => settings.loop || clipEnd.behind;
  const endAction = () => (loopsNow() ? 'loop' : 'next');
  function whereInFeed() {
    const feed = feedEl();
    if (!feed) return;
    const idx = Math.round(feed.scrollTop / (feed.clientHeight || innerHeight));
    if (clipEnd.feed !== feed) { clipEnd.feed = feed; clipEnd.furthest = idx; }
    clipEnd.furthest = Math.max(clipEnd.furthest, idx);
    const behind = idx < clipEnd.furthest;
    if (behind !== clipEnd.behind) diag.ev('playback.scrolled_back', { up: clipEnd.furthest - idx });
    clipEnd.behind = behind;
  }
  function setEndAction(which) {
    const loop = which === 'loop';
    const same = settings.loop === loop;
    settings.loop = loop;
    settings.autoAdvance = !loop;
    saveSettings();
    syncLoop();
    ui.syncEnd(!same);
    diag.ev('controls.end_action', { action: loop ? 'loop' : 'auto', changed: !same });
    toast(loop ? 'Loop on · plays this clip again' : 'Auto-scroll on · next clip at the end', '', loop ? 'loop' : 'end');
  }
  function syncLoop() {
    const v = live() ? currentVideo() : null;
    for (const [el, loop] of clipEnd.touched) {
      if (el === v) continue;
      if (el.isConnected) el.loop = loop; // handed back as X left it
      clipEnd.touched.delete(el);
    }
    if (!v) { clipEnd.video = null; return; }
    if (!clipEnd.touched.has(v)) clipEnd.touched.set(v, v.loop);
    if (v.loop !== loopsNow()) v.loop = loopsNow();
    watchEnd(v, 'tick');
  }
  function watchEnd(v, how) {
    const d = v.duration;
    const t = v.currentTime;
    const now = performance.now();
    if (clipEnd.video !== v || clipEnd.source !== v.currentSrc) {
      clipEnd.source = v.currentSrc;
      clipEnd.video = v;
      whereInFeed();
      if (v.loop !== loopsNow()) v.loop = loopsNow();
      clipEnd.t = clipEnd.stillT = t;
      clipEnd.stillAt = now;
      clipEnd.near = false;
      clipEnd.done = null;
      return;
    }
    const long = isFinite(d) && d > 1.5;
    if (long && t > 1 && t < d - 1.5) clipEnd.done = null; // playing mid-clip: the next end is a new one
    if (long && !clipEnd.near && t > d - 1) { clipEnd.near = true; diag.ev('playback.near_end', { t, dur: d, loop: v.loop, paused: v.paused }); }
    const restarted = long && clipEnd.t > d - 1.5 && t < 1 && now - clipEnd.seekAt > 1500;
    if (restarted) { clipEnd.near = false; diag.ev('playback.restart', { from: clipEnd.t, to: t, how, loop: loopsNow() }); }
    if (v.paused || Math.abs(t - clipEnd.stillT) > 0.01) { clipEnd.stillT = t; clipEnd.stillAt = now; }
    const frozen = long && !v.paused && t > d - 0.5 && now - clipEnd.stillAt > 1200;
    clipEnd.t = t;
    if (loopsNow()) return; // the element loops, and so does X
    if (restarted) clipEnded(v, 'restart');
    else if (v.ended) clipEnded(v, 'ended-poll');
    else if (frozen) clipEnded(v, 'frozen');
  }
  function clipEnded(v, how) {
    const why = !live() ? 'off' : onboard.blocking() ? 'onboarding' : v !== currentVideo() ? 'not on screen' : clipEnd.done === v ? 'handled' : '';
    if (why) {
      if (why !== 'handled' && clipEnd.ignored++ < 20) diag.ev('playback.clip_end_ignored', { how, why });
      return;
    }
    const now = performance.now();
    if (now - clipEnd.at < 1200) return; // one end, one action
    clipEnd.at = now;
    clipEnd.done = v;
    const act = endAction();
    diag.ev('playback.clip_end', { action: act === 'next' ? 'auto-scroll' : act, how });
    if (act === 'loop') {
      v.currentTime = 0;
      v.play().catch(err => playRejected(v, err));
    } else {
      // X may advance on ended itself. Allow its pager to settle first.
      const feed = feedEl();
      if (!feed) return;
      const top = feed.scrollTop;
      const id = currentTweetId();
      const source = v.currentSrc;
      const pending = clipEnd.pending = { manual: false };
      setTimeout(() => {
        if (clipEnd.pending !== pending) return;
        clipEnd.pending = null;
        if (!live() || onboard.blocking() || loopsNow() || clipEnd.done !== v) return;
        if (feed !== feedEl() || Math.abs(feed.scrollTop - top) > 1 || currentVideo() !== v ||
            currentTweetId() !== id || source !== v.currentSrc || clipEnd.seekAt >= now) return;
        step(1, pending.manual || 'auto-scroll', true);
      }, 750);
    }
  }
  addEventListener('ended', (e) => { if (e.target instanceof HTMLVideoElement) clipEnded(e.target, 'ended'); }, true);
  // X's own restart shows between ticks: check on its seek and time updates
  for (const type of ['seeking', 'timeupdate']) addEventListener(type, (e) => { if (e.target === clipEnd.video && live()) watchEnd(e.target, type); }, true);
  // </clip-end>

  // Apply volume, speed and quality to a feed video.
  const playbackBefore = new Map();
  function restorePlayback() {
    for (const [v, old] of playbackBefore) {
      if (v.volume === old.appliedVolume) v.volume = old.volume;
      if (v.playbackRate === old.appliedSpeed) v.playbackRate = old.speed;
    }
    playbackBefore.clear();
  }
  function applyPlayback(v) {
    if (!live() || !(v instanceof HTMLVideoElement) || !v.closest(X.feed) || inChat(v)) return;
    for (const el of playbackBefore.keys()) if (!el.isConnected) playbackBefore.delete(el);
    const old = playbackBefore.get(v) ?? { volume: v.volume, speed: v.playbackRate };
    playbackBefore.set(v, old);
    // Never set `muted` or volume 0: X treats both as its own mute and resets
    // to full volume. 0.001 is inaudible.
    const vol = Math.max(settings.volume, 0.001);
    if (v.volume !== vol) v.volume = vol;
    if (v.playbackRate !== settings.speed) v.playbackRate = settings.speed;
    old.appliedVolume = v.volume;
    old.appliedSpeed = v.playbackRate;
    applyQuality(v);
  }
  // media events don't bubble: use capture
  addEventListener('play', (e) => { applyPlayback(e.target); ui.syncPlay(); }, true);
  addEventListener('pause', () => ui.syncPlay(), true);
  addEventListener('loadeddata', (e) => applyPlayback(e.target), true);

  function setVolume(v) {
    settings.volume = Math.round(clamp(v, 0, 1) * 100) / 100;
    feedVideos().forEach(applyPlayback);
    ui.syncVolume();
    saveSettingsSoon();
  }
  function setSpeed(s) {
    settings.speed = s;
    feedVideos().forEach(applyPlayback);
    ui.syncPanel();
    saveSettingsSoon();
  }

  // Reservations belong to the current feed. Only a displayed frame records a view.
  const repeats = {
    last: null,
    served: new Set(), // keys X's pages already brought in this feed
    seen: new Set(), // confirmed post and media keys
    viewed: new Map(),
    previousTop: 0,
    sample: null,
    viewTime(it) {
      return Math.max(0, ...['t:' + it.rec.id, ...it.media.map((k) => 'm:' + k)].map((k) => this.viewed.get(k) || 0));
    },
    observe() {
      const id = this.last;
      const video = currentVideo();
      if (!id || currentTweetId() !== id || document.hidden || !video || video.readyState < 2 || !video.videoWidth) return;
      const source = video.currentSrc;
      if (this.sample?.id === id && this.sample.video === video && this.sample.source === source) return;
      const sample = this.sample = { id, video, source };
      const confirm = () => {
        if (this.sample !== sample) return;
        if (document.hidden || currentVideo() !== video || currentTweetId() !== id || video.currentSrc !== source || !live()) {
          this.sample = null;
          return;
        }
        const keys = this.keysOf(id);
        for (const media of tailored.pool?.get(id)?.media ?? []) keys.push('m:' + media);
        const actual = X.mediaIdInUrl.exec(source)?.[1];
        const known = keys.filter((k) => k.startsWith('m:'));
        if (actual && known.length && !known.some((k) => k.match(/\d+$/)?.[0] === actual)) { this.sample = null; return; }
        if (actual) keys.push('m:' + actual);
        const item = tailored.pool?.get(id);
        if (feedNow() === 'tailored') {
          const post = currentPost();
          if (post?.id === id) rememberSlide(post);
          if (item) XVSSession.expose(tailored.session, item.rec);
        }
        const fresh = !keys.some((k) => this.viewed.has(k) || this.seen.has(k));
        for (const k of keys) { this.viewed.delete(k); this.viewed.set(k, Date.now()); this.seen.delete(k); this.seen.add(k); }
        while (this.seen.size > 5000) this.seen.delete(this.seen.values().next().value);
        while (this.viewed.size > 5000) this.viewed.delete(this.viewed.keys().next().value);
        if (!fresh || this.direction <= 0 || feedNow() !== 'tailored' || tailored.activeProfile !== BRANCH) return;
        const progress = readJSON(sessionStorage, BRANCH_KEY + ':progress') ?? {};
        const count = progress.owner === tailored.profileSwitch ? progress.count : 0;
        if (count >= 10) return;
        const next = count + 1;
        try { sessionStorage.setItem(BRANCH_KEY + ':progress', JSON.stringify({ owner: tailored.profileSwitch, count: next })); } catch { return; }
        if (next === 5 || next === 10) {
          tailored.setPref('explore', next === 5 ? 0.25 : 0.5);
          ui.refreshTaste();
        }
        diag.ev('taste.branch_progress', { count: next });
      };
      if (typeof video.requestVideoFrameCallback === 'function' && !video.paused) video.requestVideoFrameCallback(confirm);
      else if (video.currentTime > 0 || video.getVideoPlaybackQuality?.().totalVideoFrames > 0) confirm();
      else this.sample = null;
    },
    newFeed() {
      tail = null;
      progress = { pending: 0, failed: false, changed: 0 };
      this.sample = null;
      this.previousTop = 0;
      if (tailored.ready) {
        tailored.shown.clear();
        tailored.shownMedia.clear();
        tailored.recent = tailored.session.exposures.slice();
        tailored.served = 0;
      }
      if (this.seen.size > 5000) this.seen = new Set([...this.seen].slice(-3000));
      this.served.clear();
      this.last = null;
      this.pendingMove = null;
    },
    // keys: the post id and each media id
    keysOf(id) {
      const t = getState()?.entities?.tweets?.entities?.[id];
      const media = X.mediaOf(t).map((m) => m?.id_str ?? m?.media_key).filter(Boolean);
      return [`t:${id}`, ...media.map((m) => `m:${m}`)];
    },
    // Keys of a post in a feed page: its id, its media, and a reposted original's.
    resultKeys(r) {
      r = r?.tweet ?? r;
      if (!r?.rest_id) return [];
      const orig = (r.legacy?.retweeted_status_result ?? r.retweeted_status_result)?.result;
      const media = [r, orig?.tweet ?? orig].flatMap((x) => X.mediaOf(x?.legacy ?? x)).map((m) => m?.id_str ?? m?.media_key).filter(Boolean);
      return [`t:${r.rest_id}`, ...media.map((m) => `m:${m}`)];
    },
    // A feed page (Algorithmic / Creator): posts already served in this feed
    // are left out; with More discovery on, posts served in an earlier feed of
    // this tab also move to the end of the page (still there, just later).
    filterPage(json) {
      unrepost(json);
      const pin = location.pathname.match(statusPath)?.[2];
      if (pin) for (const k of this.keysOf(pin)) this.served.add(k);
      let dropped = 0;
      let later = 0;
      const find = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 12) return;
        if (Array.isArray(o.entries) && o.entries.some((e) => e?.entryId)) {
          const tweets = o.entries.filter((e) => /^tweet-\d+$/.test(e?.entryId ?? '') && e.entryId !== `tweet-${pin}`); // the post you opened stays
          const keyed = tweets.map((e) => [e, this.resultKeys(e.content?.itemContent?.tweet_results?.result)]);
          const reserved = new Set(this.served);
          const repeat = keyed.filter(([, keys]) => {
            if (keys.some((k) => reserved.has(k))) return true;
            for (const key of keys) reserved.add(key);
            return false;
          });
          if (repeat.length && (repeat.length < tweets.length || !o.entries.some((e) => e.entryId?.startsWith('cursor')))) {
            for (const [e] of repeat) o.entries.splice(o.entries.indexOf(e), 1);
            dropped += repeat.length;
          }
          // Keep one entry on an otherwise empty cursor page so the client can request the next page.
          if (repeat.length && repeat.length === tweets.length && o.entries.some((e) => e.entryId?.startsWith('cursor'))) {
            const oldest = [...repeat].sort((a, b) => Math.max(0, ...a[1].map((k) => this.viewed.get(k) || 0)) - Math.max(0, ...b[1].map((k) => this.viewed.get(k) || 0)))[0];
            for (const pair of repeat) if (pair !== oldest) { o.entries.splice(o.entries.indexOf(pair[0]), 1); dropped++; }
          }
          const kept = keyed.filter(([e]) => o.entries.includes(e));
          const old = settings.skipRepeats ? kept.filter(([, k]) => k.some((x) => this.seen.has(x))) : [];
          if (old.length && old.length < kept.length) {
            const big = (e) => BigInt(e.sortIndex ?? 0);
            const vals = kept.map(([e]) => e.sortIndex).sort((x, y) => (BigInt(y) > BigInt(x) ? 1 : BigInt(y) < BigInt(x) ? -1 : 0));
            const isOld = new Set(old.map(([e]) => e));
            const byX = kept.map(([e]) => e).sort((x, y) => (big(y) > big(x) ? 1 : big(y) < big(x) ? -1 : 0)); // X's order
            [...byX.filter((e) => !isOld.has(e)), ...byX.filter((e) => isOld.has(e))].forEach((e, i) => { e.sortIndex = vals[i]; });
            later += old.length;
          }
          for (const [e, k] of kept) for (const x of k) this.served.add(x);
          while (this.served.size > 10000) this.served.delete(this.served.values().next().value);
          return;
        }
        for (const k in o) find(o[k], depth + 1);
      };
      find(json, 0);
      if (dropped || later) diag.ev('feed.repeats', { dropped, later });
      return json;
    },
    // Called every tick. Returns true when the current video changed.
    check() {
      const id = currentTweetId();
      const feed = feedEl();
      const top = feed?.scrollTop ?? 0;
      if (!id || !feed || id === this.last) return false;
      const first = this.last === null;
      this.last = id;
      const pending = this.pendingMove;
      const recentMove = pending && performance.now() - pending.at < 1500;
      this.direction = first ? 0 : recentMove ? (pending.user ? pending.dir : 0) : Math.sign(top - this.previousTop);
      this.pendingMove = null;
      this.previousTop = top;
      this.sample = null;
      return true;
    },
  };

  // Like / bookmark / repost: press X's own buttons for the current post.

  // The video's slide: the widest ancestor holding no other feed video
  // (each slide also has a blurred copy of its video).
  function slideOf(v) {
    const feed = feedEl();
    if (!v || !feed) return null;
    const r = v.getBoundingClientRect();
    const mid = (r.top + r.bottom) / 2;
    const h = feed.clientHeight || innerHeight;
    const holdsOther = (n) => [...n.querySelectorAll('video')].some((o) => {
      const q = o.getBoundingClientRect();
      return Math.abs((q.top + q.bottom) / 2 - mid) > h / 2;
    });
    for (let n = v.parentElement; n && n !== feed && feed.contains(n); n = n.parentElement) {
      if (holdsOther(n)) break;
      if (n.querySelector(X.like) || n.querySelector(X.bookmark)) return n;
    }
    return null;
  }
  // The outermost box around a video that holds no other slide's video
  // (rebuilt client: its slides have no like/bookmark test ids).
  function slideAround(v) {
    const feed = feedEl();
    if (!v || !feed) return null;
    const mid = (r) => (r.top + r.bottom) / 2;
    const at = mid(v.getBoundingClientRect());
    const h = feed.clientHeight || innerHeight;
    let slide = null;
    for (let n = v.parentElement; n && n !== feed && feed.contains(n); n = n.parentElement) {
      if ([...n.querySelectorAll('video')].some((o) => Math.abs(mid(o.getBoundingClientRect()) - at) > h / 2)) break;
      slide = n;
    }
    return slide;
  }
  // X's button for the current video: in its slide, else level with it
  // outside the feed, else the only one outside the feed.
  // Some rebuilt slides expose only accessible names. Match a complete
  // action label, never a substring such as "people who liked this".
  const nativeLabels = [
    [X.like, /^(like|gilla)$/i, /^(unlike|remove like|sluta gilla|\u00e5ngra gilla)$/i],
    [X.bookmark, /^(bookmark|add bookmark|add to bookmarks|bokm\u00e4rk|l\u00e4gg till bokm\u00e4rke)$/i, /^(remove bookmark|remove from bookmarks|ta bort bokm\u00e4rke)$/i],
    [X.repost, /^(repost|reposta|\u00e5terpublicera)$/i, /^(undo repost|\u00e5ngra repost|\u00e5ngra \u00e5terpublicering)$/i],
    ['comments', /^(comments|show comments|view replies|show replies|visa svar|kommentarer)$/i, /^(hide comments|hide replies|d\u00f6lj svar)$/i],
  ];
  function buttonLabel(b) {
    return (b.getAttribute('aria-label') || b.getAttribute('title') || '').trim().replace(/^[\d.,\s]+(?:likes?|reposts?|bookmarks?)?[.,]?\s*/i, '');
  }
  function buttonActive(b, onSel) {
    if (!b) return false;
    if (b.dataset.testid === onSel) return true;
    const label = nativeLabels.find(([sel]) => sel.includes('"' + onSel + '"'));
    return b.getAttribute('aria-pressed') === 'true' || !!label?.[2].test(buttonLabel(b));
  }
  function slideButton(sel) {
    const post = visiblePost();
    const labels = nativeLabels.find(row => row[0] === sel);
    if (!post || !labels) return null;
    const actual = X.mediaIdInUrl.exec(currentVideo()?.currentSrc ?? '')?.[1];
    const expected = X.mediaOf(post.tweet).map(m => m?.id_str ?? m?.media_key?.split('_').pop()).filter(Boolean);
    if (actual && expected.length && !expected.includes(actual)) return null;
    const buttons = [...post.slide.querySelectorAll('button, [role="button"], ' + sel)].filter(b => {
      if (inChat(b) || b.disabled || b.closest('[data-testid="quoteTweet"], [data-quoted-tweet], [role="menu"], [inert]')) return false;
      const owner = b.closest('[data-tweet-id], [data-post-id]');
      if (owner && (owner.dataset.tweetId || owner.dataset.postId) !== post.id) return false;
      const label = buttonLabel(b);
      return b.matches(sel) || labels[1].test(label) || labels[2].test(label);
    });
    return buttons.length === 1 ? buttons[0] : null;
  }
  function xButton(sel) {
    const v = currentVideo();
    const feed = feedEl();
    if (!v || !feed) return null;
    if (feed.matches(X.feeds.rebuilt)) return slideButton(sel);
    const own = slideOf(v)?.querySelector(sel);
    if (own) return own;
    const r = v.getBoundingClientRect();
    // smallest ancestor of the feed that holds a matching button
    let scope = feed.parentElement;
    for (let n = 0; scope && n < 12 && ![...scope.querySelectorAll(sel)].some((b) => !feed.contains(b)); n++) scope = scope.parentElement;
    const all = [...(scope ?? feed).querySelectorAll(sel)].filter((b) => !feed.contains(b) && !inChat(b));
    const level = all.find((b) => {
      const q = b.getBoundingClientRect();
      return q.height && q.top >= r.top - 60 && q.bottom <= r.bottom + 60;
    });
    if (level) return level;
    return all.length === 1 ? all[0] : null;
  }
  // The viewer's React context. While its UI is hidden X unmounts the buttons;
  // setTweetContentHidden shows them again.
  function xViewerContext() {
    for (const start of [currentVideo(), feedEl()]) {
      if (!start) continue;
      let f = fiberOf(start);
      for (let n = 0; f && n < 120; f = f.return, n++) {
        const v = f.memoizedProps?.value;
        if (v && typeof v === 'object' && typeof v.setTweetContentHidden === 'function') return v;
      }
    }
    return null;
  }
  const xUiSwitch = () => xViewerContext()?.setTweetContentHidden ?? null;
  // Hide X's overlay while Vibe Scroll is active. The setting can restore
  // the old behavior where a video click reveals it until the next clip.
  // X's buttons set their own pointer-events (React Native Web), so the rule
  // covers every descendant; visibility also drops them from hover and Tab.
  // Our presses use element.click(), which still works on hidden elements.
  // Never a video, nor anything holding one: some posts put their player inside
  // that container, and hiding it left the video area blank until the next swipe.
  const GUARD = ':is([data-testid^="immersive-tweet-ui-content-container-"], [data-testid^="immersive-tweet-ui-content-container-"] *):not(video):not(:has(video)) { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }';
  const guardEl = document.createElement('style');
  guardEl.textContent = GUARD;
  function xUiGuard(on) {
    if (on && !guardEl.isConnected) document.documentElement.append(guardEl);
    else if (!on) guardEl.remove();
  }
  function keepXUiHidden() {
    xUiGuard(true);
    if (!pressing) xUiSwitch()?.(true);
  }
  // Turn captions off once per feed through the same context.
  let captionsDoneFor = null;
  function captionsOff() {
    const ctx = xViewerContext();
    const set = ctx?.setHasClosedCaptioning;
    if (typeof set !== 'function' || captionsDoneFor === set) return;
    captionsDoneFor = set;
    set(false);
  }

  // Comments (T). X's viewer has a desktop layout with the post's replies in
  // a drawer, following each swipe, but never turns it on: wide screens go to
  // the post page instead. It is one useState flag in the viewer component,
  // the one after [unused = false] and [current post]; we set it, and float
  // the drawer over the right edge as glass in X's own colours.
  const drawerEl = () => document.querySelector(X.drawer);
  function xDrawerSwitch() {
    let f = fiberOf(feedEl() ?? document.body);
    for (let n = 0; f && n < 120; f = f.return, n++) {
      const p = f.memoizedProps;
      if (!p || !('pinnedTweetId' in p) || typeof p.fetchTweetIfNeeded !== 'function') continue;
      const s = [];
      for (let h = f.memoizedState; h; h = h.next) if (typeof h.queue?.dispatch === 'function') s.push(h);
      for (let i = 0; i + 2 < s.length; i++) {
        const post = s[i + 1].memoizedState;
        if (s[i].memoizedState === false && (post === null || typeof post?.id_str === 'string') && typeof s[i + 2].memoizedState === 'boolean') return s[i + 2].queue.dispatch;
      }
      return null;
    }
    return null;
  }
  // ----- Design tokens: the ONLY place colours, glass, shadows and motion are
  // defined (see DESIGN.md). Component CSS below uses var(--name) only; the
  // comments drawer (outside our shadow root) reads the same values from here.
  // eval/design.test.js fails the build on a colour literal anywhere else.
  const TOKENS = {
    // same in every look and theme
    tastePalettes: {
      neon: ['Neon Sherbet', '325 95% 64%', '42 100% 59%'],
      slime: ['Swamp Disco', '89 94% 48%', '176 100% 48%'],
      comet: ['Blue Comet', '195 100% 58%', '257 100% 72%'],
      melon: ['Melon Glitch', '352 100% 67%', '96 90% 52%'],
      peach: ['Peach Static', '18 100% 66%', '310 93% 71%'],
      ghost: ['Ghost Radio', '175 80% 67%', '285 93% 72%'],
      lava: ['Lava Lamp', '4 100% 62%', '50 100% 59%'],
      candy: ['Candy Orbit', '311 92% 68%', '210 96% 67%'],
      beet: ['Beet Juice', '336 84% 55%', '268 87% 68%'],
      tide: ['Tidal Taffy', '211 100% 57%', '153 90% 57%'],
      citrus: ['Citrus UFO', '57 100% 54%', '173 89% 54%'],
      berry: ['Berry Fizz', '278 96% 68%', '2 98% 72%'],
      mono: ['Monochrome', '0 0% 100%', '0 0% 30%'], // black and white, for Minimal: bright white to deep grey
    },
    base: {
      heart: '#f91880', mark: '#1d9bf0', repost: '#00ba7c', warn: '#ffad1f',
      chili: '#f04444',
      'active-green': '#8ff0b4', // Branch your taste: Active
      'resolution-sd': '#f5a36b', 'resolution-hd': '#55c9ed', 'resolution-full-hd': '#69db9a', 'resolution-uhd': '#bc9cff',
      ink: '#0f1419', // X's near-black
      'on-video': '#ffffff', // white straight on the video (parked power button, guide)
      'badge-ring': 'rgba(0, 0, 0, .18)', // the Tailored badge's edge on bright glass
      'badge-ink': 'rgba(0, 0, 0, .8)', // marks on the taste gradient: every palette is bright, dark ink reads on all of them
      halo: 'drop-shadow(0 0 1px rgba(0, 0, 0, .9)) drop-shadow(0 1px 3px rgba(0, 0, 0, .6))',
      'halo-soft': 'drop-shadow(0 0 1px rgba(0, 0, 0, .9)) drop-shadow(0 1px 2px rgba(0, 0, 0, .5))',
      'halo-thin': 'drop-shadow(0 0 1px rgba(0, 0, 0, .9))',
      'halo-text': '0 1px 2px rgba(0, 0, 0, .72)',
      'hero-shadow': '0 calc(2px * var(--cs, 1)) calc(8px * var(--cs, 1)) rgba(0, 0, 0, .18)',
      'start-bg': 'rgba(15, 20, 25, .62)', 'start-fg': '#ffffff',
      'start-shadow': '0 2px 10px rgba(0, 0, 0, .25), 0 0 0 1px rgba(255, 255, 255, .1)',
      'start-glass': 'blur(12px)', 'start-key': 'rgba(255, 255, 255, .12)', 'start-key-line': 'rgba(255, 255, 255, .18)',
      'power-ring': 'rgba(255, 255, 255, .35)',
      scrim: 'rgba(0, 0, 0, .45)', // onboarding chooser only: dims the paused video behind it
      'toast-glass': 'blur(16px) saturate(1.4)',
      'seek-track': 'rgba(255, 255, 255, .16)', 'seek-buffer': 'rgba(255, 255, 255, .22)',
      'seek-knob': '#ffffff', 'seek-knob-shadow': '0 1px 4px rgba(0, 0, 0, .4)',
      // wheel guide: one high-contrast style on every look
      'guide-ring': '#ffffff', 'guide-ring-shadow': '0 0 0 1px rgba(0, 0, 0, .55), inset 0 0 0 1px rgba(0, 0, 0, .35)',
      'guide-bg': 'rgba(10, 12, 14, .86)', 'guide-fg': '#ffffff', 'guide-muted': 'rgba(255, 255, 255, .8)', 'guide-shadow': '0 4px 14px rgba(0, 0, 0, .35)',
      // Taste tags: acid gradient by strength (HSL parts, used as hsl(var(--x) / alpha))
      'acid-lime': '95 100% 55%', 'acid-cyan': '175 100% 55%', 'acid-mint': '160 100% 55%', 'acid-ring': '150 100% 55%',
      'caption-dark-top': 'rgba(13, 19, 27, .34)', 'caption-dark-bottom': 'rgba(7, 11, 17, .44)',
      'caption-ink': '#f5f8fb', 'caption-muted': '#d8e2e9',
      'dark-ink-shadow': '0 1px 2px rgba(3, 9, 15, .76)',
      'halo-ink-shadow': '0 0 2px rgba(3, 9, 15, .6), 0 1px 2px rgba(3, 9, 15, .85)', // light glass: white text holds on bright frames too
      'acid-magenta': '300 100% 70%', 'acid-magenta-glow': '300 100% 62%',
      spring: 'cubic-bezier(.34, 1.56, .64, 1)', out: 'cubic-bezier(.2, .8, .2, 1)',
      // corner radii, scaled with Size: pills (rail, chips, buttons), popups, menu rows, small tags
      'r-pill': 'calc(999px * var(--cs, 1))', 'r-pop': 'calc(16px * var(--cs, 1))', 'r-row': 'calc(10px * var(--cs, 1))', 'r-tag': 'calc(6px * var(--cs, 1))',
    },
    // Glass, dark (default)
    dark: {
      card: 'rgba(16, 18, 22, .6)', capcard: 'rgba(16, 18, 22, .5)', solid: '#16181c',
      line: 'rgba(255, 255, 255, .08)', fg: '#ffffff', muted: '#c3cad1', soft: 'rgba(255, 255, 255, .08)',
      hover: 'rgba(255, 255, 255, .09)', press: 'rgba(255, 255, 255, .16)', thumb: 'rgba(255, 255, 255, .18)',
      hero: '#f5f7f8', 'hero-fg': '#0f1419',
      shadow: '0 6px 22px rgba(0, 0, 0, .3)', glass: 'blur(18px) saturate(1.4)',
      'seg-thumb-shadow': '0 calc(1px * var(--cs, 1)) calc(4px * var(--cs, 1)) rgba(0, 0, 0, .16)',
      'switch-knob-on': '#0f1419',
      'glass-head': 'rgba(66, 82, 91, .79)', 'glass-body': 'rgba(27, 37, 45, .83)', 'glass-foot': 'rgba(15, 23, 31, .88)',
      'glass-edge-top': 'rgba(211, 237, 247, .28)', 'glass-edge-bottom': 'rgba(118, 146, 164, .11)',
      'glass-depth': 'rgba(10, 18, 28, .28)', 'glass-sheen': 'rgba(226, 248, 255, .05)',
      'drawer-glass': 'rgba(16, 24, 33, .48)', 'drawer-blur': 'blur(12px) saturate(1.18)',
      'key-top': 'rgba(192, 218, 230, .20)', 'key-bottom': 'rgba(19, 29, 40, .55)',
      'key-well': 'rgba(10, 18, 28, .52)', 'key-lip': 'rgba(178, 213, 232, .25)',
      'drawer-ink': '#e7e9ea', 'drawer-line': 'rgba(255, 255, 255, .1)',
    },
    // Glass, light: the same clear glass as dark, a shade lighter (frost, rim and
    // keys); text stays white so it reads on any video frame.
    light: {
      card: 'rgba(255, 255, 255, .16)', capcard: 'rgba(255, 255, 255, .14)', solid: '#2b3138',
      line: 'rgba(255, 255, 255, .14)', fg: '#ffffff', muted: '#dfe5ea', soft: 'rgba(255, 255, 255, .12)',
      hover: 'rgba(255, 255, 255, .144)', press: 'rgba(255, 255, 255, .24)', thumb: 'rgba(255, 255, 255, .26)',
      hero: '#ffffff', 'hero-fg': '#0f1419',
      shadow: '0 6px 22px rgba(0, 0, 0, .22)', glass: 'blur(20px) saturate(1.5) brightness(1.04)',
      'seg-thumb-shadow': '0 calc(1px * var(--cs, 1)) calc(4px * var(--cs, 1)) rgba(0, 0, 0, .16)',
      'switch-knob-on': '#0f1419',
      'glass-head': 'rgba(196, 212, 222, .68)', 'glass-body': 'rgba(116, 134, 146, .64)', 'glass-foot': 'rgba(82, 98, 110, .70)',
      'glass-edge-top': 'rgba(255, 255, 255, .42)', 'glass-edge-bottom': 'rgba(160, 190, 205, .16)',
      'glass-depth': 'rgba(10, 18, 28, .24)', 'glass-sheen': 'rgba(255, 255, 255, .09)',
      'drawer-glass': 'rgba(120, 138, 150, .42)', 'drawer-blur': 'blur(14px) saturate(1.2) brightness(1.08)',
      'key-top': 'rgba(235, 245, 250, .34)', 'key-bottom': 'rgba(70, 90, 104, .45)',
      'key-well': 'rgba(30, 44, 56, .40)', 'key-lip': 'rgba(225, 240, 248, .36)',
      'drawer-ink': '#f1f4f6', 'drawer-line': 'rgba(255, 255, 255, .14)',
    },
    // Minimal: no panels; everything white with a dark halo (always dark)
    minimal: {
      card: 'rgba(0, 0, 0, .4)', capcard: 'transparent', glass: 'none', shadow: 'none',
      fg: '#ffffff', muted: 'rgba(255, 255, 255, .86)', line: 'rgba(255, 255, 255, .3)', soft: 'rgba(0, 0, 0, .32)',
      hover: 'rgba(255, 255, 255, .126)', press: 'rgba(255, 255, 255, .22)', thumb: '#ffffff', hero: '#ffffff', 'hero-fg': '#000000', 'seg-thumb': '#ffffff', 'seg-on': '#000000',
      menu: 'rgba(0, 0, 0, .74)', 'tip-bg': 'rgba(0, 0, 0, .86)', keycap: 'rgba(255, 255, 255, .2)', 'tag-bg': 'rgba(255, 255, 255, .18)',
    },
    // Minimal rail and folded bar: no panel at all, the halo carries each icon
    minimalBar: {
      fg: '#ffffff', muted: 'rgba(255, 255, 255, .88)', line: 'rgba(255, 255, 255, .35)', hover: 'rgba(0, 0, 0, .252)', press: 'rgba(0, 0, 0, .4)',
      hero: '#ffffff', 'hero-fg': '#000000', soft: 'rgba(0, 0, 0, .32)', thumb: '#ffffff', 'seg-thumb': '#ffffff', 'seg-on': '#000000',
    },
  };
  const tokenCss = (map) => Object.entries(map).map(([k, v]) => `--${k}: ${v};`).join('\n    ');
  const drawerStyle = document.createElement('style');
  // Follows our look and theme: Glass as a dark or light panel, Minimal with
  // no panel and white text on a dark halo, like the rest of the controls.
  // X's own colours stay unless they would clash with the panel.
  function paintDrawer() {
    const minimal = settings.look === 'minimal';
    const light = !minimal && settings.theme === 'light';
    const rgb = (getComputedStyle(document.body).backgroundColor.match(/\d+/g) ?? [0, 0, 0]).map(Number);
    const xLight = rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114 > 128;
    const B = TOKENS.base;
    const T = light ? TOKENS.light : TOKENS.dark;
    const panel = minimal ? 'background: transparent; box-shadow: none;'
      : `background: color-mix(in srgb, ${T['drawer-glass']} ${settings.glassOpacity}%, transparent); -webkit-backdrop-filter: ${T['drawer-blur']}; backdrop-filter: ${T['drawer-blur']}; box-shadow: inset 0 1px ${T['glass-edge-top']}, 0 3px 12px ${T['glass-depth']};`;
    const ink = minimal ? `${X.drawer} * { color: ${TOKENS.minimal.fg} !important; border-color: ${TOKENS.minimal.line} !important; text-shadow: ${B['halo-text']}; }
${X.drawer} svg { filter: ${B['halo-thin']}; }`
      : light !== xLight ? `${X.drawer} * { color: ${T['drawer-ink']} !important; border-color: ${T['drawer-line']} !important; }` : '';
    const legibility = minimal ? '' : `text-shadow: ${B['dark-ink-shadow']};`;
    const clear = minimal || light !== xLight ? `\n${X.drawer} div:not([role="button"]) { background-color: transparent !important; }` : '';
    const css = `${X.drawer} { position: fixed !important; top: 12px !important; right: 12px !important; bottom: var(--xvs-drawer-bottom, 12px) !important; height: auto !important; max-height: calc(100dvh - 12px - var(--xvs-drawer-bottom, 12px)) !important; width: min(380px, calc(100vw - 24px)); display: flex; flex-direction: column; border-radius: 16px; overflow: hidden; ${panel} ${legibility} }
${X.drawer} > * { flex: 1 1 auto; width: 100% !important; min-height: 0; background: transparent !important; border: 0 !important; }
${X.drawer} :is([data-testid="cellInnerDiv"], article) { background: transparent !important; }
${ink}${clear}`;
    if (drawerStyle.textContent !== css) drawerStyle.textContent = css;
    if (!drawerStyle.isConnected) document.documentElement.append(drawerStyle);
  }
  // Open on every visit to scroll mode; T, the button or a click outside
  // closes it until the next visit.
  let commentsOpen = false;
  let drawerTries = 0;
  let drawerWas = false;
  let drawerAlignment = 'closed';
  let refreshedPost = null;
  function syncComments() {
    const want = live() && commentsOpen;
    const drawer = drawerEl();
    const has = !!drawer;
    const id = currentTweetId();
    const link = drawer?.querySelector('article a[href*="/status/"] time')?.closest('a');
    const drawerPost = link?.pathname.match(/\/status\/(\d+)/)?.[1];
    const alignment = !has ? 'closed' : !drawerPost || !id ? 'unknown' : drawerPost === id ? 'match' : 'different';
    if (alignment !== drawerAlignment) {
      drawerAlignment = alignment;
      diag.ev('viewer.comments', { alignment });
    }
    if (has !== drawerWas) { drawerWas = has; ui.placeCap(); }
    if (want) paintDrawer();
    else if (!has) drawerStyle.remove();
    if (!want || alignment === 'match') refreshedPost = null;
    if (want && alignment === 'different' && refreshedPost !== id && currentVideo()) {
      // Let the next tick reopen the drawer on the now visible post, once.
      refreshedPost = id;
      xDrawerSwitch()?.(false);
      return;
    }
    if (want === has) { if (has) drawerTries = 0; return; }
    if (want && drawerTries >= 8) return;
    xDrawerSwitch()?.(want);
    if (want && ++drawerTries === 8) {
      commentsOpen = false;
      ui.syncComments();
      toast('Couldn’t open X’s comments · open the original post', 'no comments drawer in X’s viewer', 'warn');
    }
  }
  function toggleComments(force) {
    if (force === undefined && live() && feedEl()?.matches(X.feeds.rebuilt)) {
      const button = slideButton('comments');
      if (button) return button.click();
      const post = currentPost();
      if (post) return window.open('/' + post.user + '/status/' + post.id, '_blank', 'noopener');
      return toast('Open the original post to read replies', '', 'warn');
    }
    commentsOpen = typeof force === 'boolean' ? force : !commentsOpen;
    drawerTries = 0;
    ui.syncComments();
    syncComments();
    ui.syncCaption();
  }
  // Tailored: the clip on screen is judged once when the page goes away.
  addEventListener('pagehide', () => { try { tailored.finish('exit'); } catch { /* never block unload */ } });
  // Tailored: opening a profile from the caption box or the comments counts.
  // The clip's own creator = a profile visit (creator +0.25); anyone else in
  // its comments = engagement with the clip.
  addEventListener('click', (e) => {
    if (!tailored.on() || !live() || inChat(origin(e))) return;
    const path = e.composedPath?.() ?? [];
    const a = path.find((n) => n instanceof HTMLAnchorElement && n.href);
    if (!a || !(ui.owns(origin(e)) || inDrawer(origin(e)))) return;
    let u;
    try { u = new URL(a.href, location.href); } catch { return; }
    const handle = u.origin === location.origin && u.pathname.match(/^\/(\w{1,15})\/?$/)?.[1];
    if (!handle || /^(home|explore|i|search|notifications|messages|settings|compose)$/i.test(handle)) return;
    const own = handle.toLowerCase() === String(postAuthor(currentTweetId()).user ?? '').toLowerCase();
    tailored.acted(own ? 'profile' : 'comments');
  }, true);

  // A click outside the comments only closes them (like the menus): it goes
  // nowhere else. Our controls and X's popups (menus, dialogs, hover cards)
  // still work; the viewer itself is a dialog, so only those without the feed.
  const X_POPUP = '[role="menu"], [role="listbox"], [role="dialog"], [aria-modal="true"], [data-testid="HoverCard"]';
  const inXPopup = (t) => { const p = t instanceof Element && t.closest(X_POPUP); return !!p && !p.contains(feedEl()); };
  let outsidePress = null;
  function outsideComments(t) {
    return live() && viewerTarget(t) && drawerEl() && !inDrawer(t) && !ui.owns(t) && !ui.anyOpen() && !inXPopup(t);
  }
  // Observe the gesture without taking it from X. Dismiss only on a
  // completed click; a drag, touch cancellation or wheel leaves replies open.
  addEventListener('pointerdown', (e) => {
    outsidePress = e.isPrimary && e.button === 0 && outsideComments(origin(e))
      ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
  }, { capture: true, passive: true });
  const trackOutsidePress = (e) => {
    if (outsidePress?.id === e.pointerId && Math.hypot(e.clientX - outsidePress.x, e.clientY - outsidePress.y) > 6) outsidePress = null;
  };
  for (const type of ['pointermove', 'pointerup']) addEventListener(type, trackOutsidePress, { capture: true, passive: true });
  addEventListener('pointercancel', () => { outsidePress = null; }, { capture: true, passive: true });
  addEventListener('click', (e) => {
    const press = outsidePress;
    outsidePress = null;
    if (!press || !e.detail || !outsideComments(origin(e))) return;
    toggleComments(false);
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
  // In the comments, x.com links and posts open in a new tab, so the feed
  // stays. Buttons, the reply box and other sites' links stay X's.
  // Selecting text opens nothing, so it can be copied: a drag that selects
  // is ignored, and a plain click waits a beat in case it becomes a
  // double or triple click (which selects words).
  const selecting = () => { const s = getSelection(); return !!s && !s.isCollapsed && !!String(s).trim(); };
  let openTimer = 0;
  addEventListener('click', (e) => {
    const t = origin(e);
    if (!live() || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !inDrawer(t) || typing(t)) return;
    let a = t.closest('a[href]');
    if (!a) {
      if (t.closest('button, [role="button"], [role="menuitem"], [role="tab"], input, label')) return;
      a = t.closest('article')?.querySelector('a[href*="/status/"] time')?.closest('a[href]');
    }
    if (!a || new URL(a.href).origin !== location.origin) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    clearTimeout(openTimer);
    if (selecting() || e.detail > 1) return;
    const href = a.href;
    openTimer = setTimeout(() => { if (!selecting()) window.open(href, '_blank', 'noopener'); }, 250);
  }, true);
  // Keeps X's UI invisible while it is shown for a press.
  const STEALTH = '[data-testid^="immersive-tweet-ui-content-container-"]:not(:has(video)) { opacity: 0 !important; transition: none !important; } [data-testid^="immersive-tweet-ui-content-container-"]:has(video) > :not(:has(video)):not(video) { opacity: 0 !important; transition: none !important; }';
  let stealthEl = null;
  let stealthTimer = 0;
  function stealth(on) {
    clearTimeout(stealthTimer);
    if (on) {
      if (!stealthEl) { stealthEl = document.createElement('style'); stealthEl.textContent = STEALTH; }
      if (!stealthEl.isConnected) document.documentElement.append(stealthEl);
    } else stealthTimer = setTimeout(() => stealthEl?.remove(), 900); // after X's fade-out
  }
  const later = (ms) => new Promise((res) => setTimeout(res, ms));
  function actionButtonPostId(button) {
    const overlay = button?.closest(X_UI);
    return overlay?.dataset.testid?.match(/^immersive-tweet-ui-content-container-(\d+)$/)?.[1];
  }
  async function poll(sel, tries, ms) {
    let b = xButton(sel);
    for (let i = 0; !b && i < tries; i++) {
      await later(ms);
      b = xButton(sel);
    }
    return b;
  }
  // Press X's button. Returns the prior state (true = active), or null if not found.
  const menuEl = document.createElement('style');
  // confirm: the menu item to pick after the press (repost), clicked before X's UI hides again.
  async function pressX(sel, onSel, confirm, id) {
    const press = async (b) => {
      const buttonId = actionButtonPostId(b);
      if (!live() || !b.isConnected || inChat(b) || (progress.moving && !progress.moving.done) || !currentVideo() || currentTweetId() !== id || (buttonId && buttonId !== id)) return null;
      const was = buttonActive(b, onSel);
      if (!confirm) { b.click(); return was; }
      // Rebuilt menus belong to X.
      // Let the user pick Repost themselves, then verify the state as usual.
      if (feedEl()?.matches(X.feeds.rebuilt)) { b.click(); return was; }
      // X's menu stays invisible while we pick from it
      menuEl.textContent = `[role="menu"]:has(${confirm}) { opacity: 0 !important; }`;
      document.documentElement.append(menuEl);
      const prior = new Set(document.querySelectorAll(confirm));
      b.click();
      let c;
      for (let i = 0; i <= 15; i++) {
        if (!live() || currentTweetId() !== id) break;
        const buttons = [...document.querySelectorAll(confirm)].filter(el => !prior.has(el) && !inChat(el));
        if (buttons.length === 1) { c = buttons[0]; c.click(); break; }
        await later(40);
      }
      setTimeout(() => menuEl.remove(), 300);
      return c ? was : null;
    };
    let b = xButton(sel);
    if (b) return press(b);
    const show = xUiSwitch();
    if (show) {
      stealth(true);
      show(false);
      b = await poll(sel, 15, 40);
      const was = b ? await press(b) : null;
      // hide X's UI again after the press
      setTimeout(() => { if (live()) show(true); stealth(false); }, 120);
      if (b) return was;
    }
    b = await poll(sel, 6, 80);
    return b ? press(b) : null;
  }
  // Last confirmed like state for slides whose native controls have unmounted.
  const knownLikes = new Map();
  function rememberLike(id, state) {
    knownLikes.delete(id);
    knownLikes.set(id, state);
    if (knownLikes.size > 200) knownLikes.delete(knownLikes.keys().next().value);
  }
  function likeState(id, fromStore, button) {
    if (!id) return false;
    const buttonId = actionButtonPostId(button);
    const native = button && (!buttonId || buttonId === id) ? buttonActive(button, X.liked) : undefined;
    const actual = typeof fromStore === 'boolean' ? fromStore : native;
    const previous = knownLikes.get(id);
    if (typeof actual === 'boolean') {
      if (previous?.on !== actual) rememberLike(id, { on: actual });
      return actual;
    }
    return previous?.on ?? false;
  }
  function actionState() {
    const id = currentTweetId();
    const t = id && getState()?.entities?.tweets?.entities?.[id];
    // The viewer can still show the previous slide while its URL updates.
    // Account flags on the current post take priority over visible controls;
    // the button is read only when X's store has no flag for the post.
    const like = id && xButton(X.like);
    const mark = id && xButton(X.bookmark);
    const rt = id && xButton(X.repost);
    return {
      canLike: !!like || !!t,
      liked: likeState(id, t?.favorited ?? t?.legacy?.favorited, like),
      canMark: !!mark || !!t,
      marked: t?.bookmarked ?? t?.legacy?.bookmarked ?? (buttonActive(mark, X.bookmarked)),
      canRepost: !!rt || !!t,
      reposted: t?.retweeted ?? t?.legacy?.retweeted ?? (buttonActive(rt, X.reposted)),
    };
  }
  // Verify X's own state before applying local feedback. Never
  // click twice on timeout: that could undo a successful account action.
  function nativeActionState(kind, id, sel, onSel) {
    const t = getState()?.entities?.tweets?.entities?.[id];
    const key = { like: 'favorited', bookmark: 'bookmarked', repost: 'retweeted' }[kind];
    const stored = t?.[key] ?? t?.legacy?.[key];
    if (typeof stored === 'boolean') return stored;
    const button = xButton(sel);
    const owner = actionButtonPostId(button);
    if (!button || (owner && owner !== id)) return undefined;
    return buttonActive(button, onSel);
  }
  const verifyingActions = new Set();
  let pressing = false;
  async function toggleAction(kind) {
    const id = currentTweetId();
    const key = kind + ':' + id;
    if ((progress.moving && !progress.moving.done) || !currentVideo() || pressing || verifyingActions.has(key)) return diag.ev('action.blocked', { action: kind, reason: 'busy' });
    const [sel, onSel, confirm] = { like: [X.like, X.liked], bookmark: [X.bookmark, X.bookmarked], repost: [X.repost, X.reposted, X.repostConfirm] }[kind];
    const op = diag.op(`action.${kind}`);
    if (!id) return op.end('failed', { reason: 'no_clip' });
    verifyingActions.add(key);
    try {
      let was;
      pressing = true;
      try { was = await pressX(sel, onSel, confirm, id); }
      finally { pressing = false; }
      if (!live() || currentTweetId() !== id) return op.end('canceled', { reason: 'left' });
      if (was === null) {
        op.end('failed', { reason: 'no_button' });
        return toast(`Couldn’t reach X’s ${kind} button · use X’s controls`, 'no X action button for the video on screen', 'warn');
      }
      for (const delay of [0, 100, 200, 400, 800, 1000]) {
        if (delay) await later(delay);
        if (!live() || currentTweetId() !== id) return op.end('canceled', { reason: 'left' });
        if (nativeActionState(kind, id, sel, onSel) !== !was) continue;
        if (kind === 'like') rememberLike(id, { on: !was });
        op.end('succeeded', { reason: 'confirmed', on: !was });
        ui.pulse(kind, !was);
        if (tailored.on()) tailored.acted(kind, !was);
        return;
      }
      op.end('timeout');
      toast(`Couldn’t confirm ${kind} on X · check the post before retrying`, '', 'warn');
    } catch (err) {
      op.end('failed', { reason: 'error', err });
    } finally {
      verifyingActions.delete(key);
      if (live() && currentTweetId() === id) ui.syncActions();
    }
  }

  // Leave browser zoom and horizontal trackpad gestures alone.
  function takeWheel(e) {
    if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return false;
    e.preventDefault();
    e.stopPropagation();
    return true;
  }

  // One wheel gesture (ended by 180 ms of quiet) calls fn once with +1 (down) or -1 (up).
  function wheelSteps(target, fn, enabled = () => true) {
    let ready = true;
    let quiet;
    target.addEventListener('wheel', (e) => {
      if (!enabled() || !takeWheel(e)) return;
      clearTimeout(quiet);
      quiet = setTimeout(() => (ready = true), 180);
      if (!ready) return;
      ready = false;
      fn(e.deltaY > 0 ? 1 : -1, e);
    }, { passive: false });
  }

  // Wheel on the play button: one speed step; up faster, down slower.
  function speedStep(dir) {
    const s = SPEEDS[clamp(SPEEDS.indexOf(settings.speed) - dir, 0, SPEEDS.length - 1)];
    if (s !== settings.speed) setSpeed(s);
    toast(s === 1 ? 'Normal speed' : `${s}×`, '', 'speed');
  }

  function downloadUrl(raw) {
    if (typeof raw !== 'string' || raw.length > 2048) return '';
    try {
      const url = new URL(raw);
      if (url.origin === 'https://video.twimg.com' && !url.username && !url.password && !url.hash &&
          /^\/(?:ext_tw_video|amplify_video|tweet_video)\/\d+\/[\w/-]+\.mp4$/.test(url.pathname)) return url.href;
    } catch { /* the player can expose a blob or an empty source */ }
    return '';
  }

  // Use the live player to identify the media in posts with several videos.
  // The post supplies the MP4 variants when the player is streaming HLS.
  function currentDownloadUrl(video, id) {
    return currentDownloadVariant(video, id)?.url ?? '';
  }

  function currentDownloadVariant(video, id) {
    const direct = downloadUrl(video.currentSrc);
    const playerSource = direct || findHls(video)?.url || video.currentSrc;
    const playing = X.mediaIdInUrl.exec(playerSource ?? '')?.[1];
    const tweets = getState()?.entities?.tweets?.entities;
    const tweet = tweets?.[id] ?? visibleTweet(id);
    const pooled = tailored.pool?.get(id)?.result;
    const groups = new Map();
    for (const source of [tweet, pooled]) {
      const post = source?.tweet ?? source;
      const original = (post?.legacy ?? post)?.retweeted_status_result?.result;
      const retweet = tweets?.[(post?.legacy ?? post)?.retweeted_status_id_str];
      for (const item of [post, original?.tweet ?? original, retweet]) {
        for (const media of X.mediaOf(item)) {
          if (!media?.video_info) continue;
          const variants = (media.video_info.variants ?? []).map((variant) => ({
            url: downloadUrl(variant?.url), bitrate: Number(variant?.bitrate) || 0,
          })).filter((variant) => variant.url);
          const mediaId = X.mediaIdInUrl.exec(variants[0]?.url ?? '')?.[1] ??
            String(media.id_str ?? media.media_key ?? '').match(/\d+$/)?.[0];
          if (!mediaId) return null;
          // Merge duplicates from X's store and the candidate pool. Never cross
          // media IDs, even when a malformed variant list mixes two videos.
          const candidates = groups.get(mediaId) ?? new Map();
          for (const variant of variants) {
            if (X.mediaIdInUrl.exec(variant.url)?.[1] !== mediaId) continue;
            if ((candidates.get(variant.url)?.bitrate ?? -1) < variant.bitrate) candidates.set(variant.url, variant);
          }
          groups.set(mediaId, candidates);
        }
      }
    }
    if (playing ? groups.size && !groups.has(playing) : groups.size !== 1) return null;
    const selected = playing ? groups.get(playing) : groups.values().next().value;
    const sorted = [...(selected?.values() ?? [])].sort((a, b) => b.bitrate - a.bitrate);
    const best = sorted[0];
    if (!best) return direct ? { url: direct, bitrate: 0 } : null;
    const lower = sorted.find(v => v.bitrate > 0 && v.bitrate < best.bitrate);
    return lower ? { ...best, fallback: lower.url } : best;
  }

  // Hover text for the download button: resolution from the MP4 path. Nothing is fetched.
  function downloadTip(video, id) {
    const variant = video && id ? currentDownloadVariant(video, id) : null;
    if (!variant?.url) return 'Download';
    const parts = ['Download'];
    const dims = /\/(\d{2,5})x(\d{2,5})\//.exec(new URL(variant.url).pathname);
    const lines = dims ? Math.min(+dims[1], +dims[2]) : video.videoWidth && video.videoHeight ? Math.min(video.videoWidth, video.videoHeight) : 0;
    if (lines) parts.push(`${lines}p`);
    return parts.join(' · ');
  }

  function downloadClip(andSkip, offerLink) {
    if (!live() || (andSkip && (feedNow() !== 'tailored' || !settings.download))) return;
    const video = currentVideo();
    const leaving = progress.moving?.departing;
    const id = video && !progress.moving?.done && leaving?.video.deref() === video && leaving.src === video.currentSrc
      ? leaving.id : currentTweetId() || location.pathname.match(statusPath)?.[2];
    if (!video || !/^\d{1,25}$/.test(id ?? '') || (andSkip && !tailored.current())) {
      toast('Couldn’t identify this clip · reopen the post', '', 'warn');
      return;
    }
    const { url, fallback } = currentDownloadVariant(video, id) ?? {};
    if (!url) {
      if (offerLink) ui.showToast('No direct MP4', 'download', downloadPostUrl(id));
      else toast('No matching MP4 for this clip', '', 'download');
      return;
    }
    return { id, video, url, fallback };
  }

  function bindDownload(button, andSkip, managed = false) {
    let request;
    button.addEventListener('xvs:download-request', () => {
      button.removeAttribute('data-xvs-download');
      request = null;
      const clip = downloadClip(andSkip, managed);
      if (!clip) return;
      const { id, url, fallback } = clip;
      request = managed ? { ...clip, postUrl: downloadPostUrl(id) } : clip;
      button.setAttribute('data-xvs-download', JSON.stringify({ id, url, fallback }));
      if (managed) toast('Requesting browser download', '', 'download');
    });
    button.addEventListener('xvs:download-result', (e) => {
      if (!request) return;
      const clip = request;
      request = null;
      if (managed && e.detail === 'unavailable') {
        bufferUserscriptDownload(clip, andSkip);
        return;
      }
      if (e.detail !== 'started') {
        toast('Couldn’t start download · check browser download permissions and retry', '', 'warn');
        return;
      }
      toast('Download started', '', 'download');
      if (andSkip) finishDownloadAndSkip(clip);
    });
  }

  function finishDownloadAndSkip({ id, video, url }) {
    if (!live() || feedNow() !== 'tailored' || currentTweetId() !== id ||
        currentVideo() !== video || currentDownloadUrl(video, id) !== url) return;
    if (!tailored.isMarked(id)) tailored.more();
    step(1, 'download');
  }

  const USER_DOWNLOAD_LIMIT = 500 * 1024 * 1024; // read into memory, then saved
  async function readDownload(response) {
    if (response.status !== 200 || !/^video\/mp4(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
      await response.body?.cancel();
      throw new Error('X didn’t return a full MP4');
    }
    if (Number(response.headers.get('content-length')) > USER_DOWNLOAD_LIMIT) {
      await response.body?.cancel();
      return null;
    }
    const reader = response.body.getReader();
    const chunks = [];
    let bytes = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > USER_DOWNLOAD_LIMIT) {
          await reader.cancel();
          return null;
        }
        chunks.push(value);
      }
      const expected = Number(response.headers.get('content-length'));
      if (!bytes || (expected > 0 && expected !== bytes && !response.headers.get('content-encoding')))
        throw new Error('Incomplete MP4');
      return new Blob(chunks, { type: 'video/mp4' });
    } finally {
      reader.releaseLock();
    }
  }

  const downloading = new Set();
  const waitingDownloads = [];
  let activeDownloads = 0;
  const EXTENSION_URL = 'https://github.com/n1Stark/x-vibe-scroll#--extension';
  function downloadPostUrl(id) {
    const post = currentPost();
    const postPath = post?.id === id ? post.user : 'i/web';
    return `https://x.com/${postPath}/status/${id}`;
  }
  function downloadInUserscript(event, andSkip = false) {
    const button = event.currentTarget;
    if (!event.isTrusted || button.disabled) return;
    const clip = downloadClip(andSkip, true);
    if (clip) return bufferUserscriptDownload(clip, andSkip);
  }

  async function bufferUserscriptDownload({ id, video, url, fallback }, andSkip) {
    if (downloading.has(url)) return toast('Already downloading', '', 'download');
    downloading.add(url);
    // Capture every request immediately. Limit concurrent in-memory MP4s.
    if (activeDownloads >= 2) {
      toast('Download queued', '', 'download');
      await new Promise(resolve => waitingDownloads.push(resolve));
    } else activeDownloads++;
    try {
      const signal = AbortSignal.timeout(120000);
      const fetchFile = file => nativeFetch.call(window, file, {
        mode: 'cors', credentials: 'omit', redirect: 'error', signal,
      });
      let clip;
      let response;
      try {
        response = await fetchFile(url);
        clip = await readDownload(response);
      } catch (err) {
        if (!fallback || signal.aborted || (response && ![200, 404, 410, 500, 502, 503, 504].includes(response.status))) throw err;
      }
      if (!clip && fallback && !signal.aborted) {
        toast('Trying a smaller MP4', '', 'download');
        clip = await readDownload(await fetchFile(fallback));
      }
      if (!clip) { ui.showToast('Over 500 MB: get the extension', 'download', { href: EXTENSION_URL, label: 'Extension on GitHub' }); return; }
      const link = document.createElement('a');
      const objectUrl = URL.createObjectURL(clip);
      link.href = objectUrl;
      link.download = `x-${id}.mp4`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
      toast('Video sent to browser downloads', '', 'download');
      if (andSkip) finishDownloadAndSkip({ id, video, url });
    } catch {
      toast('Couldn’t download this MP4 · open the post and retry', '', 'warn');
    } finally {
      downloading.delete(url);
      const next = waitingDownloads.shift();
      if (next) next();
      else activeDownloads--;
    }
  }

  // A click outside that only closes our open menu goes nowhere else:
  // X never sees it, so its overlay doesn't open.
  let eatClick = false;
  for (const type of ['mousedown', 'pointerup', 'mouseup', 'click']) {
    addEventListener(type, (e) => {
      if (!eatClick) return;
      if (!live() || !viewerTarget(origin(e)) || !feedEl()?.contains(e.target)) { eatClick = false; return; }
      e.preventDefault();
      e.stopImmediatePropagation();
      if (type === 'click') eatClick = false;
    }, true);
  }
  // A real click on the video shows X's overlay (X toggles it itself).
  addEventListener('click', (e) => {
    if (!settings.xOverlay || !live() || !e.isTrusted || ui.owns(origin(e)) || onXControl(origin(e))) return;
    if (feedEl()?.contains(e.target)) xUiGuard(false);
  }, true);

  // A click on the video opens the current feed’s quick
  // reactions next to it. With "Click shows
  // X's controls" on, the click is X's instead. A double click is never one.
  addEventListener('click', (e) => {
    if (!settings.quickReactions || settings.xOverlay || !live() || !e.isTrusted || e.button !== 0 || feedNow() === 'creator' || onboard.blocking()) return;
    const t = origin(e);
    if (ui.owns(t) || !(t instanceof Element) || !feedEl()?.contains(t) || inDrawer(t) || onXControl(t) || t.closest('a[href], button, [role="button"], [role="slider"], input')) return;
    ui.quickAt(e.clientX, e.clientY, e.detail);
  }, true);

  // Event target, including inside the shadow root.
  const origin = (e) => e.composedPath?.()[0] ?? e.target;
  const typing = t => t instanceof Element && (t.isContentEditable || !!t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], :is(.meter, .trk)[role="slider"]'));

  function toggleCollapsed(force) {
    settings.collapsed = typeof force === 'boolean' ? force : !settings.collapsed;
    settings.tucked = false;
    saveSettings();
    ui.syncCollapsed();
  }
  function toggleTucked(force) {
    settings.tucked = typeof force === 'boolean' ? force : !settings.tucked;
    saveSettings();
    ui.syncCollapsed();
  }
  function setPower(on) {
    diag.ev('lifecycle.power', { on });
    settings.off = !on;
    saveSettings();
    if (!on) {
      if (ownFullscreen && fullRoot()) document.exitFullscreen().catch(() => {});
      onboard.cancel('power');
      tailored.finish('exit');
      ui.closeAll(false);
      ui.closeQuick();
      releaseViewer();
      xUiSwitch()?.(false);
      syncLoop();
      restorePlayback();
      if (commentsOpen) toggleComments(false);
    } else {
      if (inViewer()) { keepXUiHidden(); applyPlayback(currentVideo()); }
      wake();
    }
    ui.syncPower();
    toast(on ? 'Controls on' : 'Power or Shift + X', '', 'power');
  }
  function releaseViewer() {
    inputEpoch++;
    swipe = outsidePress = clipEnd.pending = resume = null;
    eatClick = swallowClick = false;
    wheelReady = true;
    clearTimeout(wheelQuiet);
    clearTimeout(stealthTimer);
    stealthEl?.remove();
    menuEl.remove();
    xUiGuard(false);
    drawerStyle.remove();
    xSearch.ctl?.abort();
    lastClip = null;
    if (!inViewer()) openedHere = false;
    if (progress.moving) {
      progress.moving.queued = null;
      progress.moving.end('canceled', { reason: 'left' });
      progress.moving = null;
    }
  }
  // Fullscreen the shared root so the X feed and our sibling host stay together.
  let ownFullscreen = false;
  let changingFullscreen = false;
  const fullRoot = () => document.fullscreenElement === document.documentElement;
  async function toggleFullscreen() {
    if (changingFullscreen || !live()) return;
    const op = diag.op('viewer.fullscreen');
    const enter = !fullRoot();
    const feed = feedEl();
    const slot = feed?.clientHeight ? Math.round(feed.scrollTop / feed.clientHeight) : 0;
    const epoch = inputEpoch;
    changingFullscreen = true;
    try {
      if (enter) {
        await document.documentElement.requestFullscreen();
        ownFullscreen = fullRoot();
        if (!live() && ownFullscreen) await document.exitFullscreen();
      } else await document.exitFullscreen();
      if (fullRoot() !== enter) return op.end('canceled', {reason:'left'});
      op.end('succeeded');
      const align = () => {
        if (feed && live() && fullRoot() === enter && feed === feedEl() && epoch === inputEpoch && feed.scrollHeight > feed.clientHeight)
          feed.scrollTop = slot * feed.clientHeight;
      };
      align();
      requestAnimationFrame(align);
      setTimeout(align, 180);
    } catch (err) {
      op.end('failed', { reason: 'error', err });
      toast('Fullscreen unavailable · use the browser’s fullscreen command', '', 'warn');
    } finally { changingFullscreen = false; }
  }
  document.addEventListener('fullscreenchange', () => {
    if (!fullRoot()) ownFullscreen = false;
    if (live()) wake();
  });
  function toggleSeekbar() {
    settings.seekbar = !settings.seekbar;
    saveSettings();
    ui.syncPanel();
    ui.syncCollapsed();
    ui.syncProgress();
    toast(settings.seekbar ? 'Progress bar on' : 'Progress bar off', '', 'line');
  }

  // Keyboard, in capture phase to run before X's shortcuts (X focuses its
  // Close button, so Space would otherwise close the viewer).
  addEventListener(
    'keydown',
    (e) => {
      const t = origin(e);
      if (inChat(t) || (inViewer() && (!viewerTarget(t) || settings.off)) || (!ui.owns(t) && (typing(t) || inXPopup(t)))) return;
      // Esc closes open menus before reaching X
      if (e.key === 'Escape' && inViewer() && ui.quickOpen()) return stop(e, () => ui.closeQuick());
      if (e.key === 'Escape' && inViewer() && ui.anyOpen()) return stop(e, ui.closeTopMenu);
      if (e.key === 'Escape' && fullRoot() && live()) return stop(e, toggleFullscreen);
      if (ui.editingTaste()) {
        // X may take focus just before the clip-change tick. Don't send a stray key to its viewer.
        if (!ui.owns(t)) return stop(e, () => ui.refreshTaste());
        return;
      }
      if (ui.owns(t) && t.closest?.('.ends, .seg, .seek, .captext, [role=tablist]') && /^(Arrow|Home|End|Page)/.test(e.key)) return;
      if (!settings.shortcuts || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || typing(t)) return;
      if (!inViewer()) {
        if ((e.key === 'v' || e.key === 'V') && !e.shiftKey && !e.repeat && videoOnScreen()) stop(e, () => open());
        return;
      }
      if (settings.off) return; // keys never bring the controls up; only the mouse near them does
      if (ui.owns(t)) {
        if (t.closest('.pop:not(.tastebox)')) return; // the menu handles its own keys (the Taste box lets them through, so you can watch it learn)
        if (e.code === 'Space' || e.key === 'Enter') return; // Space / Enter activate our buttons
      }
      if (typeof e.key !== 'string') return; // autofill and synthetic keydowns can carry no key
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if ((k === 'ArrowUp' || k === 'ArrowDown') && (inDrawer(t) || inXPopup(t) || (ui.owns(t) && t.closest('.help, .pop')))) return;
      const actions = {
        ArrowDown: () => step(1, 'key'),
        ArrowUp: () => step(-1, 'key'),
        ArrowLeft: () => seekBy(-5), ArrowRight: () => seekBy(5),
        l: () => toggleAction('like'),
        b: () => toggleAction('bookmark'),
        r: () => toggleAction('repost'),
        t: () => toggleComments(),
        c: () => switchFeed(urlMode() === 'creator' ? mainFeed : 'creator'),
        a: () => switchFeed(feedNow() === 'tailored' ? 'related' : 'tailored'),
        f: toggleFullscreen,
        p: toggleSeekbar,
        d: () => ui.toggleCaption(),
        e: () => toggleTucked(),
        h: () => ui.toggle('help'),
        v: close,
        Escape: close,
        o: () => setEndAction('loop'),
        n: () => setEndAction('auto'),
        i: toggleXOverlay,
      };
      if (feedNow() === 'tailored' && !e.repeat && ['+', '=', '-', '_'].includes(e.key)) {
        ui.noteControl(ui.keyControl(e.key));
        pressLog(e.key, 'key');
        return stop(e, () => (e.key === '-' || e.key === '_' ? ui.toggleFeedback() : tailored.more()));
      }
      if (e.shiftKey) return;
      const act = e.code === 'Space' ? togglePlay : e.repeat && (k === 'Escape' || 'lbrtcapdehvonif'.includes(k)) ? null : actions[k];
      if (!act) return;
      const name = e.code === 'Space' ? 'Space' : k;
      ui.noteControl(ui.keyControl(name));
      if (!e.repeat) pressLog(name, 'key');
      stop(e, act);
    },
    true
  );
  function stop(e, fn) {
    e.preventDefault();
    e.stopImmediatePropagation();
    fn();
  }
  // Debug log: each press as its action and source (key, click). Repeats within
  // 3 s become one record with a count. Whether it worked is up to the action's
  // own operation record (navigation, feeds, X actions, Taste), not a guess
  // from the screen: a valid press may change nothing you can see.
  const KEY_ACTIONS = { ArrowDown: 'next', ArrowUp: 'previous', ArrowLeft: 'seek_back', ArrowRight: 'seek_forward', l: 'like', b: 'bookmark', r: 'repost',
    t: 'comments', c: 'creator_feed', a: 'tailored_feed', p: 'progress_bar', d: 'caption', e: 'hide_controls', h: 'help', v: 'close', o: 'loop', n: 'auto_scroll',
    f: 'fullscreen', i: 'x_controls', Space: 'play_pause', '+': 'super_like', '=': 'super_like', '-': 'less', _: 'less' };
  function pressLog(name, src) {
    diag.ev('action.received', { action: src === 'key' ? KEY_ACTIONS[name] ?? 'other' : name, source: diagSource(src) });
  }
  // A click on the video shows X's own controls (caption, buttons, its player bar) when on.
  function toggleXOverlay() {
    setVideoClick(settings.xOverlay ? 'default' : 'native');
    toast(settings.xOverlay ? 'X’s controls enabled' : 'Controller enabled', '', 'eye');
  }
  function setVideoClick(mode) {
    settings.xOverlay = mode === 'native';
    settings.quickReactions = mode === 'quick';
    ui.closeQuick();
    if (!settings.xOverlay) keepXUiHidden();
    saveSettings();
    ui.syncPanel();
  }

  // Clicks show the controls and never pause.
  addEventListener('pointerdown', (e) => live() && (ui.nearControls(e.clientX, e.clientY) || (!settings.xOverlay && !ui.owns(origin(e)))) && wake(), true);

  // UI, in a shadow root to isolate styles from X.

  // SVG icon bodies, parsed with DOMParser (no innerHTML).
  const P = {
    fullscreen: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
    exitFull: '<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 017.6-1.8"/>',
    x: '<path fill="currentColor" stroke="none" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/>', // X's logo (local, drawn in place of the letter)
    up: '<path d="M6 14.5l6-6 6 6"/>',
    down: '<path d="M6 9.5l6 6 6-6"/>',
    loop: '<path d="M12 12c-2.1-2.7-3.7-4-5.6-4a4 4 0 000 8c1.9 0 3.5-1.3 5.6-4zm0 0c2.1 2.7 3.7 4 5.6 4a4 4 0 000-8c-1.9 0-3.5 1.3-5.6 4z"/>', // infinity: not the repost arrows
    autonext: '<path d="M7 6l5 5 5-5"/><path d="M7 12.5l5 5 5-5"/>',
    rewind: '<path d="M5 12a7 7 0 107-7H9"/><path d="M11.5 2.5L9 5l2.5 2.5"/>',
    fwd: '<path d="M19 12a7 7 0 11-7-7h3"/><path d="M12.5 2.5L15 5l-2.5 2.5"/>',
    bug: '<rect x="8" y="7.5" width="8" height="12" rx="4"/><path d="M12 12v7.5M8 13H4.5M19.5 13H16M8.3 17l-3 1.8M15.7 17l3 1.8M9.5 8L7.5 5.5M14.5 8l2-2.5"/>',
    play: '<path d="M8 5.8v12.4a.8.8 0 001.2.7l9.6-6.2a.8.8 0 000-1.4L9.2 5.1A.8.8 0 008 5.8z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    speaker: '<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z" fill="currentColor" stroke-linejoin="round"/><path class="w1" d="M15 9.5a3.5 3.5 0 010 5"/><path class="w2" d="M17.5 7a7 7 0 010 10"/>',
    muted: '<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z" fill="currentColor" stroke-linejoin="round"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.6-7.5 10-7.5 10z"/>',
    repost: '<path d="M4.5 9l3-3 3 3M7.5 6v9.5a2 2 0 002 2H13"/><path d="M19.5 15l-3 3-3-3M16.5 18V8.5a2 2 0 00-2-2H11"/>',
    talk: '<path d="M12 4.5c4.4 0 8 2.9 8 6.5s-3.6 6.5-8 6.5c-.9 0-1.8-.1-2.6-.4L5 19l1.1-3.6C4.8 14.2 4 12.7 4 11c0-3.6 3.6-6.5 8-6.5z" stroke-linejoin="round"/>',
    download: '<path d="M12 4v11m-4-4 4 4 4-4M5 16v3h14v-3" stroke-linecap="round" stroke-linejoin="round"/>',
    mark: '<path d="M7 4.5h10a.5.5 0 01.5.5v14.6l-6-4.1-5.5 4.1V5a.5.5 0 01.5-.5z" transform="translate(.5 0)"/>',
    minimize: '<path d="M14 4v6h6M10 20v-6H4"/>',
    expand: '<path d="M14 4h6v6M10 20H4v-6"/>',
    related: '<path d="M10 3.5l1.6 4.9 4.9 1.6-4.9 1.6L10 16.5l-1.6-4.9L3.5 10l4.9-1.6z" fill="currentColor" stroke="none"/><path d="M17.5 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="currentColor" stroke="none"/>',
    creator: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20a7.2 7.2 0 0114.4 0"/>',
    tailored: '<path d="M4.5 7h9M17.5 7h2M4.5 17h3M11.5 17h8"/><circle cx="15.5" cy="7" r="2"/><circle cx="9.5" cy="17" r="2"/>',
    more: '<path d="M3.5 17l6-6 4 4 7-7.5"/><path d="M15 7.5h5.5V13"/>', // trending up: More of
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    close: '<path d="M7 7l10 10M17 7L7 17"/>',
    save: '<path d="M5.5 4.5h10l3 3v12h-13z" stroke-linejoin="round"/><path d="M8.5 4.5v4.5h6V4.5M8.5 19.5v-5h7v5"/>',
    undo: '<path d="M9 14.5L4.5 10 9 5.5"/><path d="M4.5 10H15a4.5 4.5 0 010 9h-3"/>',
    pen: '<path d="M5 19l4-.9L19.3 7.8l-3.1-3.1L5.9 15zM14.5 6.4l3.1 3.1" stroke-linejoin="round"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    palette: '<path d="M12 3a9 9 0 100 18h1a1.7 1.7 0 001.2-2.9 1.7 1.7 0 011.2-2.9H18a3 3 0 003-3A9 9 0 0012 3z"/><circle cx="7.5" cy="10" r=".8" fill="currentColor"/><circle cx="11" cy="7" r=".8" fill="currentColor"/><circle cx="15.5" cy="8" r=".8" fill="currentColor"/>',
    chili: '<g transform="translate(4.6 4.6) scale(.8)"><path d="M16 7c0-2 1.4-3.6 3.5-4M17 7c2.4 0 3.7 1.9 3.2 4.2-.9 4.2-4.6 7.6-9.5 8.8-2.9.7-5.5.4-7.4-.2 4.7-1.2 7.4-4.3 8.7-8.8.7-2.5 2.1-4 5-4Z" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M6 1.8l1.05 3.15L10.2 6 7.05 7.05 6 10.2 4.95 7.05 1.8 6l3.15-1.05z" fill="currentColor" stroke="none"/>',
    less: '<path d="M3.5 7l6 6 4-4 7 7.5"/><path d="M15 16.5h5.5V11"/>', // trending down: Less of / Less like this
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    stars: '<path d="M9 3l1.4 4.1 4.1 1.4-4.1 1.4L9 14l-1.4-4.1L3.5 8.5l4.1-1.4z" fill="currentColor" stroke="none"/><path d="M17.5 12.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor" stroke="none"/>',
    chev: '<path d="M9.5 6l6 6-6 6"/>',
    back: '<path d="M14.5 6l-6 6 6 6"/>',
    speed: '<circle cx="12" cy="12" r="8.5"/><path d="M10.2 9v6l4.8-3z" fill="currentColor" stroke="none"/>',
    line: '<path d="M4 12h8"/><path d="M12 12h8" opacity=".35"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>',
    bars: '<path d="M6 19v-4M10 19V9M14 19v-7M18 19V5"/>',
    // Super Like / Less: thumbs up and down
    thumbUp: '<path d="M7.5 10.5v9h-3v-9z" stroke-linejoin="round"/><path d="M7.5 10.5l3.8-6.6c1.5 0 2.5 1.2 2.1 2.7l-.8 3.4h5.1c1.3 0 2.2 1.2 1.9 2.4l-1.3 5.8c-.2 1-1.1 1.6-2.1 1.6H7.5" stroke-linejoin="round"/>',
    thumbDown: '<g transform="matrix(1 0 0 -1 0 24)"><path d="M7.5 10.5v9h-3v-9z" stroke-linejoin="round"/><path d="M7.5 10.5l3.8-6.6c1.5 0 2.5 1.2 2.1 2.7l-.8 3.4h5.1c1.3 0 2.2 1.2 1.9 2.4l-1.3 5.8c-.2 1-1.1 1.6-2.1 1.6H7.5" stroke-linejoin="round"/></g>',
    brain: '<path d="M12 5.5a3 3 0 00-5.2-1.6A3 3 0 004 7.5a3 3 0 00-.5 5 3.2 3.2 0 002.5 5 3 3 0 006 .5z" stroke-linejoin="round"/><path d="M12 5.5a3 3 0 015.2-1.6A3 3 0 0120 7.5a3 3 0 01.5 5 3.2 3.2 0 01-2.5 5 3 3 0 01-6 .5z" stroke-linejoin="round"/><path d="M12 5.5v13M8 10.5a2 2 0 002-2M16 10.5a2 2 0 01-2-2M8.5 14.5H10M15.5 14.5H14" stroke-linecap="round"/>',
    shuffle: '<path d="M16 4h4v4"/><path d="M20 4l-6.5 6.5"/><path d="M4 20l6.5-6.5"/><path d="M16 20h4v-4"/><path d="M20 20L4 4"/>',
    repeat: '<path d="M4 11V9.5A3.5 3.5 0 017.5 6H19"/><path d="M16 3l3 3-3 3"/><path d="M20 13v1.5a3.5 3.5 0 01-3.5 3.5H5"/><path d="M8 21l-3-3 3-3"/>',
    tip: '<path d="M5 6.5h14a1.5 1.5 0 011.5 1.5v7a1.5 1.5 0 01-1.5 1.5h-7l-4 3v-3H5A1.5 1.5 0 013.5 15V8A1.5 1.5 0 015 6.5z"/>',
    size: '<path d="M3.5 18l4.5-12 4.5 12M5.2 13.5h5.6"/><path d="M14.5 18l3-8 3 8M15.6 15.3h3.8"/>',
    sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    eye: '<path d="M3.5 12s3-6 8.5-6 8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6z"/><circle cx="12" cy="12" r="2.5"/>',
    power: '<path d="M12 4v7.5"/><path d="M7.2 7.3a7 7 0 109.6 0"/>',
    hide: '<path d="M3.5 12s3-6 8.5-6 8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6z"/><circle cx="12" cy="12" r="2.5"/><path d="M4.5 4.5l15 15"/>',
    cc: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M10.5 10.3a2.2 2.2 0 100 3.4M17 10.3a2.2 2.2 0 100 3.4"/>',
    keys: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><path d="M7 10h.01M10.5 10h.01M14 10h.01M17 10h.01M8 14h8"/>',
    open: '<path d="M13.5 5.5h5v5M18.5 5.5l-7.5 7.5"/><path d="M17 13.5v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 17.5v-9A1.5 1.5 0 0 1 6.5 7h4"/>',
    pin: '<path d="M9.5 4.5h5l-.8 5.2 2.8 2.8h-9l2.8-2.8z" stroke-linejoin="round"/><path d="M12 12.5v6.5"/>',
    text: '<path d="M5 7h14M5 12h14M5 17h9"/>',
    wheel: '<rect x="7" y="3.5" width="10" height="17" rx="5"/><path class="wh" d="M12 7.5v2.5"/>',
    reel: '<rect x="6.5" y="3" width="11" height="18" rx="3"/><path d="M10.5 9.3v5.4l4.3-2.7z" fill="currentColor" stroke="none"/>',
    cog: (() => {
      const pts = [];
      for (let i = 0; i < 16; i++) {
        const a0 = (i / 16) * Math.PI * 2 - Math.PI / 16;
        const a1 = a0 + Math.PI / 8;
        const r = i % 2 ? 7 : 9.25;
        for (const a of [a0 + 0.06, a1 - 0.06]) pts.push(`${(12 + r * Math.cos(a)).toFixed(2)} ${(12 + r * Math.sin(a)).toFixed(2)}`);
      }
      return `<path d="M${pts.join('L')}Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.75"/>`;
    })(),
  };
  function svg(body, cls = '') {
    const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${body}</svg>`;
    return document.importNode(new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement, true);
  }  // Tailored (Beta)'s mark: the chili with its stars in a circle of your taste gradient
  function tbadge() {
    const b = document.createElement('span');
    b.className = 'tbadge';
    b.setAttribute('aria-hidden', 'true');
    b.append(svg(P.chili));
    return b;
  }

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) return '0:00';
    s = Math.floor(s);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
  };

  // 'light' or 'dark', from X's page background.
  const CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  /* tokens:start (generated from TOKENS; edit the values there) */
  .root {
    ${tokenCss({ ...TOKENS.base, ...TOKENS.dark })}
    font: 500 calc(13px * var(--ts, 1))/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
    color: var(--fg);
    --track-start: hsl(var(--taste-start, var(--acid-lime)) / .70);
    --track-end: hsl(var(--taste-end, var(--acid-cyan)) / .95);
    --track-gradient: linear-gradient(90deg, var(--track-start), var(--track-end));
    -webkit-font-smoothing: antialiased;
  }
  .root[data-theme="light"] {
    ${tokenCss(TOKENS.light)}
  }
  /* looks: Glass puts everything on see-through panels. Minimal drops the
     panels: like a video player, everything is white with a dark halo so it
     reads on any frame, and menus sit on a light shade without blur.
     Minimal is always white, so light mode only changes Glass. */
  .root[data-look="minimal"] {
    ${tokenCss(TOKENS.minimal)}
    text-shadow: var(--halo-text);
  }
  .root[data-look="minimal"] :is(.rail, .pill, .seekctl) {
    ${tokenCss(TOKENS.minimalBar)}
  }
  /* tokens:end */
  .root[data-look="minimal"] :is(.pop, .help, .capbox, .toast, .ob-card) svg { filter: var(--halo-soft); }
  .root[data-look="minimal"] .ib.hero { text-shadow: none; }
  .root[data-look="minimal"] :is(.rail, .pill, .seekctl) { color: var(--fg); background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .root[data-look="minimal"] :is(.rail, .pill, .seekctl) > * { filter: var(--halo); }
  [hidden] { display: none !important; }
  button { font: inherit; color: inherit; margin: 0; }
  svg { width: 16px; height: 16px; display: block; }
  button:focus-visible, input:focus-visible, .seek:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
  kbd {
    display: inline-block; min-width: calc(20px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)) calc(6px * var(--cs, 1)); border: 0;
    border-radius: var(--r-tag); background: var(--soft); font: 600 calc(11px * var(--ts, 1))/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
    text-align: center; color: var(--fg); white-space: pre;
  }

  /* start button */
  .start {
    position: fixed; right: 0; top: 0; z-index: 2147483646;
    display: flex; align-items: center; height: 32px; padding: 0 8px; gap: 0;
    border: 0; border-radius: 999px; cursor: pointer;
    background: var(--start-bg); color: var(--start-fg); box-shadow: var(--start-shadow);
    -webkit-backdrop-filter: var(--start-glass); backdrop-filter: var(--start-glass);
    opacity: 0; pointer-events: none; transform: scale(.92);
    transition: opacity .18s, gap .25s var(--out), transform .2s var(--spring);
  }
  .start.on { opacity: .9; pointer-events: auto; transform: none; }
  .start .label { max-width: 160px; overflow: hidden; white-space: nowrap; display: flex; align-items: center; gap: 7px; font-size: calc(12.5px * var(--ts, 1)); font-weight: 600; transition: max-width .3s var(--out); }
  .start kbd { background: var(--start-key); border-color: var(--start-key-line); color: var(--start-fg); min-width: calc(18px * var(--cs, 1)); padding: 0 calc(5px * var(--cs, 1)); }
  .start.on:hover, .start.on:focus-visible { opacity: 1; gap: 7px; }
  .start:hover .label, .start:focus-visible .label { max-width: 160px; }
  .start:active { transform: scale(.94); }
  .start.nudge { animation: nudge .5s var(--spring); }
  @keyframes nudge { 30% { transform: translateX(-4px); } 60% { transform: translateX(3px); } }

  /* rail (also the folded bar), and the hide button just below it */
  .rail, .pill {
    position: fixed; z-index: 2147483647; left: 0; top: 0;
    display: flex; flex-direction: column; align-items: center;
    background: var(--card); box-shadow: var(--shadow); color: var(--fg); border-radius: var(--r-pill);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    transition: opacity .35s var(--out), transform .35s var(--out);
    touch-action: none; cursor: grab; user-select: none; animation: rise .3s var(--out);
  }
  .rail, .pill { min-width: max(42px, calc(30px * var(--cs, 1))); padding: max(6px, calc(3px * var(--cs, 1))); } /* wide enough for the time */
  .rail { gap: calc(1px * var(--cs, 1)); }
  .pill { gap: calc(3px * var(--cs, 1)); } /* hide and power: their keys must not touch */
  .rail.folded :is(.seg, .taste[hidden] + .sep, #cog, #fold, #mark, #repost), .rail:not(.folded) #unfold { display: none; }
  .rail > .taste { margin-top: calc(2px * var(--cs, 1)); } /* with the feed switch: a control for the whole Tailored feed */
  .rail.tucked { visibility: hidden; }
  @keyframes rise { from { opacity: 0; transform: scale(.96); } }
  .dragging { transition: none !important; cursor: grabbing; }
  .rail { transition: opacity .35s var(--out), transform .35s var(--out), background .35s, box-shadow .35s; }
  /* the time is first in and last out: the rest wait a beat to come back and leave at once */
  .rail > *, .pill > * { transition: opacity .35s var(--out) .15s; }
  .rail > .time, .pill > .time { transition-delay: 0s; }
  .rail.idle:not(:hover):not(:focus-within):not(.dragging) { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .rail.idle:not(:hover):not(:focus-within):not(.dragging) > :not(.time) { opacity: 0; pointer-events: none; transition-delay: 0s; }
  /* the time stays, dim; it fades last and lights up under the mouse */
  .rail.idle:not(:hover):not(:focus-within):not(.dragging) > .time { opacity: .35; transition: opacity .6s var(--out) 1.2s; }
  .rail.idle > .time:hover { opacity: 1 !important; transition-delay: 0s !important; }
  .rail.idle.asleep:not(:hover):not(.near) > .time, .pill.idle.asleep:not(:hover):not(.near) > .time { opacity: 0; transition: opacity .6s var(--out); }
  .pill { transition: opacity .35s var(--out), background .35s, box-shadow .35s; }
  .pill.idle:not(:hover):not(:focus-within):not(.dragging) { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .pill.idle:not(:hover):not(:focus-within):not(.dragging) > :not(.time) { opacity: 0; pointer-events: none; transition-delay: 0s; }
  .pill.idle:not(:hover):not(:focus-within):not(.dragging) > .time { opacity: .35; transition: opacity .6s var(--out) 1.2s; }
  .pill.idle > .time:hover { opacity: 1 !important; transition-delay: 0s !important; }
  /* near but not on them: the controls show faintly, the time in full */
  .rail.near:not(:hover):not(:focus-within):not(.dragging) > :not(.time),
  .pill.near:not(.tucked):not(:hover):not(:focus-within):not(.dragging) > :not(.time) { opacity: .45; pointer-events: auto; transition-delay: 0s; }
  .rail.near:not(:hover):not(:focus-within):not(.dragging) > .time { opacity: 1; transition-delay: 0s; }
  /* a like or bookmark by key flashes just its icon, the controls stay asleep */
  .rail.idle:not(:hover) > .act.flash { opacity: 1 !important; transition: none; }
  /* ...as a bare icon: no key face around it */
  .root .rail.idle:not(:hover) > .act.flash.flash { background: none !important; box-shadow: none !important; -webkit-backdrop-filter: none; backdrop-filter: none; filter: var(--halo); }
  /* hidden controls: the time stays out of sight until the mouse comes near */
  .root:not(.off) .pill.tucked:not(.near):not(:hover):not(:focus-within):not(.dragging) { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .root:not(.off) .pill.tucked:not(.near):not(:hover):not(:focus-within):not(.dragging) > #pilltime { opacity: 0 !important; }
  .root:not(.off) .pill.tucked.near > #pilltime { opacity: 1 !important; }
  #pilltime { border: 0; background: transparent; color: var(--fg); cursor: pointer; padding: calc(2px * var(--cs, 1)) 0; }
  /* power off: only the power button stays, parked mid-left away from Chat. It blinks four
     times, then goes dark; faint once the mouse comes near, lit with "Turn on?" under it */
  .off #pilltime { display: none !important; }
  .off .pill > #power { pointer-events: auto !important; }
  .off .rail { visibility: hidden; }
  .off #tuck, .off .capgroup, .off .seek { display: none !important; }
  .off .pill { left: calc(12px * var(--cs, 1)) !important; right: auto !important; top: 50% !important; }
  .off .pill:not(:hover):not(:focus-within):not(.dragging) { opacity: 1; background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .off .pill:not(:hover) #power { opacity: 0; filter: var(--halo); color: var(--on-video); }
  .off .pill.near:not(:hover) #power { opacity: .35; }
  .off .pill.blink:not(:hover) #power { animation: standby .9s ease-in-out 4; }
  @keyframes standby { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
  .off .pill:hover { box-shadow: var(--shadow), 0 0 0 calc(2px * var(--cs, 1)) var(--power-ring); }
  .sep { width: calc(10px * var(--cs, 1)); height: calc(1px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) 0; background: var(--line); flex: none; }
  .grip { width: calc(12px * var(--cs, 1)); height: calc(6px * var(--cs, 1)); flex: none; background: radial-gradient(circle, var(--muted) calc(1px * var(--cs, 1)), transparent calc(1.5px * var(--cs, 1))) 0 50% / calc(5.33px * var(--cs, 1)) calc(4px * var(--cs, 1)) repeat-x; opacity: .7; }

  /* icon buttons */
  .ib {
    position: relative; display: grid; place-items: center; flex: none; width: calc(20px * var(--cs, 1)); height: calc(20px * var(--cs, 1)); padding: 0;
    border: 0; border-radius: 50%; background: transparent; cursor: pointer; color: var(--fg);
    transition: background .15s, transform .25s var(--spring), color .15s, opacity .15s;
  }
  .ib:hover { background: var(--hover); }
  .ib:active { transform: scale(.88); background: var(--press); transition-duration: .08s; }
  .ib[aria-expanded="true"] { background: var(--press); }
  .ib[aria-disabled="true"] { opacity: .35; }
  .ib svg { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); }
  .ib.small, .folded #vol { color: var(--muted); }
  .ib.small:hover, .folded #vol:hover { color: var(--fg); }
  .ib.small svg, .folded #vol svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .ib.hero { background: var(--hero); color: var(--hero-fg); margin: calc(1px * var(--cs, 1)) 0; box-shadow: var(--hero-shadow); }
  .ib.hero svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .ib.hero:hover { background: var(--hero); transform: scale(1.06); }
  .ib svg { transition: transform .3s var(--spring); }
  /* At the end: Loop | Auto-scroll, one strip, one thumb (fixed sizes: a switch never moves the rail) */
  .ends { position: relative; display: flex; flex-direction: column; gap: calc(1px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); flex: none; }
  .ends button { position: relative; display: grid; place-items: center; width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted); cursor: pointer; transition: color .15s; }
  .ends button:hover { color: var(--fg); background: var(--hover); }
  .ends button[aria-checked="true"] { color: var(--seg-on, var(--fg)); background: var(--seg-thumb, var(--thumb)); box-shadow: var(--seg-thumb-shadow); }
  .ends button svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .ends button.end-pulse svg { animation: beat .3s var(--spring); }
  /* Super Like / Less: a tinted pair under Like, like the feed switch */
  .tune { display: flex; flex-direction: column; gap: calc(1px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); flex: none; }
  .prefer { position: relative; }
  .root .rail .prefer #boost {
    position: absolute; right: -5px; top: -5px; z-index: 1;
    width: clamp(16px, calc(10px * var(--cs)), 22px); height: auto; aspect-ratio: 1;
    min-width: 0; min-height: 0; background: var(--solid); color: var(--fg);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .root .rail .prefer #boost svg { width: 70%; height: 70%; min-width: 0; min-height: 0; }
  .root .rail .prefer #boost:hover { color: var(--ink); background: var(--fg); }
  .tune[hidden] { display: none; }
  .tune .ib { width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); }
  .tune .ib svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .root .rail .tune .ib.act:not(.hero) { background-image: none; box-shadow: none; } /* flat inside the tint, like the feed switch */
  .root .rail .tune .ib.act:not(.hero):hover { background-color: var(--hover); }
  #cog[aria-expanded="true"] svg, #cog:hover svg { transform: rotate(60deg); }
  #fold:hover svg { transform: scale(.85); }
  #unfold:hover svg, #tuck:hover svg { transform: scale(1.12); }
  .ib[data-level="low"] .w2, .ib[data-level="min"] .w2, .ib[data-level="min"] .w1 { opacity: .2; }
  .ib .w1, .ib .w2 { transition: opacity .2s; }
  /* like / bookmark / repost */
  .act svg { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); }
  .act[aria-pressed="true"] svg path { fill: currentColor; }
  .act.like[aria-pressed="true"] { color: var(--heart); }
  .act.mark[aria-pressed="true"] { color: var(--mark); }
  .act.rt[aria-pressed="true"] { color: var(--repost); }
  .act.rt[aria-pressed="true"] svg path { fill: none; }
  .act.talk, .root[data-look="minimal"] .rail .act.talk { color: var(--mark); }
  /* quick reactions: a small glass row next to a click on the video (Tailored) */
  .qpanel {
    position: fixed; z-index: 2147483647; left: 0; top: 0; display: flex; align-items: center; gap: calc(1px * var(--cs, 1)); padding: calc(2px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--card); box-shadow: var(--shadow); color: var(--fg);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass); animation: pop .12s var(--out);
  } /* its buttons: the rail's own size (.ib 20 px, 12 px icons) */
  .qpanel .act.nudge[aria-pressed="true"] { color: var(--heart); }
  .qpanel .act.nudge[aria-pressed="true"] svg path { fill: none; }
  /* Super Like: the thumb wears the taste gradient (two copies, the top one masked); given = filled; a press = one gradient flash */
  .act.more { isolation: isolate; }
  .act.more svg { grid-area: 1 / 1; color: hsl(var(--taste-start)); }
  .act.more svg.g2 { color: hsl(var(--taste-end)); -webkit-mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); }
  .act.more.flash::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: 50%; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); opacity: 0; animation: tflash .6s var(--out); }
  @keyframes tflash { 0% { opacity: .95; transform: scale(1.2); } 100% { opacity: 0; transform: scale(1); } }
  /* Tailored badge (toasts, the feed chooser): a solid gradient circle, a white mark, readable on any look */
  .tbadge { display: grid; place-items: center; flex: none; width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); border-radius: 50%; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); color: var(--badge-ink); box-shadow: 0 0 0 calc(1px * var(--cs, 1)) var(--badge-ring); }
  .root[data-look] .tbadge svg { width: 72%; height: 72%; filter: none; }
  .toast.near .tbadge { width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); }
  .ob-choice > .tbadge { width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); margin-top: calc(1px * var(--cs, 1)); }
  .act.less.flash { color: var(--heart); }
  .act .dot {
    position: absolute; top: 0; right: 0; width: calc(5px * var(--cs, 1)); height: calc(5px * var(--cs, 1));
    border-radius: 50%; background: var(--repost); opacity: 0; pointer-events: none;
  }
  .act.less .dot { background: var(--heart); }
  .panel.tastebox {
    width: min(calc(236px * var(--cs, 1)), calc(270px * var(--ts, 1)), calc(100vw - 16px));
    padding: calc(4px * var(--cs, 1)) calc(4px * var(--cs, 1)) calc(8px * var(--cs, 1));
    scrollbar-width: thin;
  }
  .tastebox .grp { display: flex; align-items: baseline; justify-content: space-between; gap: calc(6px * var(--cs, 1)); }
  .tastebox .grp .x { flex: none; align-self: center; display: grid; place-items: center; width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); margin: calc(-3px * var(--cs, 1)) calc(-4px * var(--cs, 1)) calc(-3px * var(--cs, 1)) 0; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted); cursor: pointer; }
  .tastebox .grp .x svg { width: calc(8px * var(--cs, 1)); height: calc(8px * var(--cs, 1)); }
  .tastebox .grp .x:hover, .tastebox .grp .x:focus-visible { background: var(--press); color: var(--fg); outline: none; }
  .tastebox .grp i:has(+ .x) { margin-left: auto; }
  .tastebox .gopen { width: 100%; justify-content: flex-start; align-items: center; border: 0; background: transparent; font-family: inherit; cursor: pointer; text-align: left; }
  .tastebox .gopen svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); transition: transform .16s var(--out); }
  .tastebox .gopen[aria-expanded="true"] svg { transform: rotate(90deg); }
  .tastebox .gopen:hover, .tastebox .gopen:focus-visible { color: var(--fg); outline: none; }
  .tastebox .grp i { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; font-weight: 500; letter-spacing: 0; text-transform: none; font-size: calc(10px * var(--ts, 1)); }
  /* a tag field: small chips and the input in one box, like a form's tag input */
  .tfield {
    display: flex; flex-wrap: wrap; align-items: center; gap: calc(4px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0;
    padding: calc(4px * var(--cs, 1)); border-radius: var(--r-row); background: var(--soft); box-shadow: inset 0 0 0 calc(1px * var(--cs, 1)) var(--line); cursor: text;
  }
  .tfield:has(.tin:focus), .profile-form:focus-within { background-color: var(--press); }
  .tin {
    flex: 1 1 calc(60px * var(--cs, 1)); min-width: calc(60px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1));
    border: 0; background: transparent; color: var(--fg); font: inherit; font-size: calc(11.5px * var(--ts, 1)); outline: none;
  }
  .tin:focus-visible { outline: none; }
  .tin::placeholder { color: var(--muted); }
  .profile-form, .profile-picker {
    display: flex; align-items: center; gap: calc(4px * var(--cs, 1)); margin: calc(4px * var(--cs, 1)) calc(9px * var(--cs, 1));
    border-radius: var(--r-row); background-color: var(--soft); padding: calc(4px * var(--cs, 1));
  }
  .profile-picker { display: block; padding: 0; background: transparent; font-size: calc(11.5px * var(--ts, 1)); }
  .profile-picker .menurow { font-size: calc(11.5px * var(--ts, 1)); white-space: normal; }
  .profile-picker .menurow .mt { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .profile-list {  scrollbar-width: thin; overscroll-behavior: contain; padding-bottom: calc(2px * var(--cs, 1)); }
  .profile-list .pgrp { display: flex; justify-content: space-between; gap: calc(6px * var(--cs, 1)); padding: calc(6px * var(--cs, 1)) calc(7px * var(--cs, 1)) calc(2px * var(--cs, 1)); font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .profile-list .pgrp i { font-style: normal; font-weight: 500; letter-spacing: 0; text-transform: none; }
  .profile-list .tnone { padding-inline: calc(7px * var(--cs, 1)); }
  .profile-row { display: flex; align-items: center; gap: calc(2px * var(--cs, 1)); margin: calc(1px * var(--cs, 1)) 0; padding: calc(1px * var(--cs, 1)) calc(3px * var(--cs, 1)) calc(1px * var(--cs, 1)) 0; border-radius: var(--r-row); }
  .profile-row.on { background: var(--hover); box-shadow: inset 0 0 0 1px var(--line); }
  .profile-row .psum.hint.ask { color: var(--warn); }
  /* Branch your taste: a card on a light taste-gradient accent, a little stronger while it's on */
  .branch { display: grid; gap: calc(3px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) 0 calc(4px * var(--cs, 1)); padding: calc(6px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-row); background: linear-gradient(105deg, hsl(var(--taste-start) / .14), hsl(var(--taste-end) / .1)); box-shadow: inset 0 0 0 1px var(--line); line-height: 1.3; }
  .video-retry { position: fixed; top: 50%; left: var(--retry-x, 50%); transform: translate(-50%, -50%); pointer-events: auto; background: var(--card); color: var(--fg); }
  .recovery { box-sizing: border-box; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; width: min(260px, 78vw); padding: 12px; border-radius: var(--r-row); box-shadow: inset 0 0 0 1px var(--line); font-size: calc(12px * var(--ts)); }
  .recovery span { width: 100%; text-align: center; line-height: 1.4; }
  .recovery .tbtn { min-height: 32px; padding-inline: 12px; }
  .help .dnote a { color: var(--fg); text-decoration: underline; }
  .trk[aria-disabled="true"] { cursor: default; }
  .bstatus { display: grid; grid-template-columns: max-content max-content; justify-content: start; align-items: center; column-gap: calc(7px * var(--cs, 1)); row-gap: calc(1px * var(--cs, 1)); margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)); border-radius: var(--r-row); background: var(--hover); font-size: calc(11.5px * var(--ts, 1)); line-height: 1.35; cursor: default; }
  .bstatus .bst-name { color: var(--fg); font-weight: 650; letter-spacing: .005em; }
  .bstatus .bst-what { grid-column: 1 / -1; color: var(--muted); font-size: calc(10.5px * var(--ts, 1)); font-weight: 500; }
  .branch-active { padding: calc(1px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-pill); color: var(--active-green); background: color-mix(in srgb, var(--active-green) 16%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--active-green) 38%, transparent); font-weight: 700; font-size: calc(9.5px * var(--ts, 1)); letter-spacing: .06em; text-transform: uppercase; }
  .branch.on { background: linear-gradient(105deg, hsl(var(--taste-start) / .26), hsl(var(--taste-end) / .2)); }
  .branch .bname { display: flex; align-items: center; gap: calc(5px * var(--cs, 1)); font-weight: 700; }
  .branch .bname .tbadge, .bbar .tbadge { width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); }
  .branch .bon { margin-left: auto; padding: 0 calc(5px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--press); font-size: calc(9.5px * var(--ts, 1)); font-weight: 700; }
  .branch .bline { color: var(--muted); font-size: calc(10.5px * var(--ts, 1)); }
  .branch .btags { font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; }
  .branch .bsearch { font-size: calc(10px * var(--ts, 1)); color: var(--muted); }
  .branch .bsearch summary { cursor: pointer; width: max-content; border-radius: var(--r-tag); }
  .branch .bsearch summary:focus-visible { outline: 2px solid var(--fg); outline-offset: 1px; }
  .branch .bsearch ul { margin: calc(2px * var(--cs, 1)) 0 0; padding-left: calc(14px * var(--cs, 1)); }
  .branch .bact { display: flex; flex-wrap: wrap; gap: calc(3px * var(--cs, 1)); margin-top: calc(2px * var(--cs, 1)); }
  .branch .bact .tbtn svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .branch .bgo { font-weight: 700; }
  .bbar { display: flex; align-items: center; gap: calc(5px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) 0; padding: calc(2px * var(--cs, 1)) calc(3px * var(--cs, 1)) calc(2px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-row); background: linear-gradient(105deg, hsl(var(--taste-start) / .22), hsl(var(--taste-end) / .16)); font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; }
  .bbar .tbtn { margin-left: auto; }
  .bbar .tbtn svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .profile-row .papply { min-width: 0; flex: 1; gap: calc(4px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1)); min-height: calc(28px * var(--cs, 1)); background: transparent; }
  .profile-row .pmark { flex: none; display: grid; place-items: center; width: calc(12px * var(--cs, 1)); color: var(--repost); }
  .profile-row .pmark svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .profile-row .pname { display: grid; min-width: 0; text-align: left; line-height: 1.25; }
  .profile-row .pname .mt { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .profile-row .psum { color: var(--muted); font-size: calc(10px * var(--ts, 1)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .profile-row .psum.hint { color: var(--fg); }
  .profile-row .tbtn { flex: none; }
  .profile-row .tbtn.profile-icon { min-width: calc(19px * var(--cs, 1)); min-height: calc(19px * var(--cs, 1)); justify-content: center; padding: 0 calc(3px * var(--cs, 1)); }
  .profile-row .profile-icon svg { width: calc(10.5px * var(--cs, 1)); height: calc(10.5px * var(--cs, 1)); }
  .profile-row .tbtn[aria-disabled="true"] { opacity: .35; cursor: default; }
  .profile-row .tbtn[data-confirm] { color: var(--heart); }
  .profile-row.prename { margin: calc(2px * var(--cs, 1)) 0; padding: calc(3px * var(--cs, 1)); }
  .profile-picker .profile-form { margin: calc(3px * var(--cs, 1)) 0 0; }
  .profile-form .tbtn[disabled] { opacity: .55; cursor: default; }
  .chips { display: flex; flex-wrap: wrap; gap: calc(4px * var(--cs, 1)); padding: calc(3px * var(--cs, 1)) calc(9px * var(--cs, 1)); }
  .chip:is(.more, .less, .who, .q) {
    min-width: 0; min-height: calc(17px * var(--cs, 1)); align-self: center;
    padding-inline: calc(5px * var(--cs, 1)) calc(2px * var(--cs, 1));
    font-size: calc(10.5px * var(--ts, 1));
  }
  .chip {
    display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); max-width: 100%; min-height: calc(20px * var(--cs, 1));
    padding: 0 calc(2px * var(--cs, 1)) 0 calc(7px * var(--cs, 1)); border-radius: var(--r-tag);
    background: var(--hover); color: var(--fg); font-size: calc(11.5px * var(--ts, 1)); font-weight: 500;
    border: 0; outline: none;
  }
  /* More tags: tinted by strength (--s 0.1..1); 6+ dark text, 10 the lime-cyan gradient */
  /* More tags are glass: a lime-cyan tint, ring and glow that power up with strength (--s 0.1..1) */
  .palette-swatch { flex: none; width: calc(17px * var(--cs, 1)); height: calc(6px * var(--cs, 1)); border-radius: var(--r-tag); border: 1px solid var(--line); background: linear-gradient(100deg, hsl(var(--taste-start)), hsl(var(--taste-end))); }
  .chip.more {
    --power: calc(var(--s, 1) * var(--s, 1) * var(--s, 1));
    --a: calc(.055 + .29 * var(--power));
    --strength-sat: calc(.20 + .80 * var(--s, 1));
    --blend: calc(78% - 53% * var(--power));
    --glow-size: calc((2px + 18px * var(--power)) * var(--cs, 1));
    --glow-alpha: calc(.675 * var(--power));
    background: linear-gradient(105deg, hsl(var(--taste-start, var(--acid-lime)) / var(--a)), hsl(var(--taste-end, var(--acid-cyan)) / var(--a)) var(--blend));
    background: linear-gradient(105deg,
      hsl(from hsl(var(--taste-start, var(--acid-lime))) h calc(s * var(--strength-sat)) l / var(--a)),
      hsl(from hsl(var(--taste-end, var(--acid-cyan))) h calc(s * var(--strength-sat)) l / var(--a)) var(--blend));
    background-color: var(--hover);
    font-weight: 600;
    box-shadow: 0 0 var(--glow-size) hsl(var(--taste-end, var(--acid-ring)) / var(--glow-alpha));
    cursor: pointer;
  }
  .chip.more.max { font-weight: 700; }
  .chip.more[aria-expanded="true"], .chip.less[aria-expanded="true"] { background-color: var(--press); }
  .chip:focus-visible { outline: calc(1.5px * var(--cs, 1)) solid var(--fg); outline-offset: calc(1px * var(--cs, 1)); }
  /* strength of the picked tag: a small glass pop under it, − / + or 10 steps (click or drag) */
  .tfield { position: relative; }
  .tpop {
    position: absolute; z-index: 3; display: flex; align-items: center; gap: calc(4px * var(--cs, 1)); width: calc(212px * var(--cs, 1)); max-width: calc(100% - 8px); padding: calc(4px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--menu, var(--card)); box-shadow: var(--shadow), inset 0 0 0 calc(1px * var(--cs, 1)) var(--line);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass); font-size: calc(11px * var(--ts, 1)); animation: pop .2s var(--out);
  }
  .tpop .pm { flex: none; display: grid; place-items: center; width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%; background: var(--hover); color: var(--fg); cursor: pointer; }
  .tpop .pm svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); }
  .tpop .pm:hover, .tpop .pm:focus-visible { background: var(--press); outline: none; }
  .tpop .meter { min-width: 0; height: calc(12px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)); }
  .tpop .move { margin-left: calc(-1px * var(--cs, 1)); }
  .tpop b { flex: none; min-width: calc(14px * var(--cs, 1)); text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
  /* Familiar / New, Clip length, Age: a glass track with a few stops */
  .trange { display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; font-size: calc(10.5px * var(--ts, 1)); color: var(--muted); }
  .trange > span { flex: none; }
  .trk { position: relative; flex: 1; height: calc(6px * var(--cs, 1)); margin: calc(5px * var(--cs, 1)) 0; border-radius: var(--r-pill); background: var(--soft); box-shadow: inset 0 0 0 calc(1px * var(--cs, 1)) var(--line); cursor: pointer; touch-action: none; outline: none; }
  .trk::before { content: ""; position: absolute; inset: calc(-8px * var(--cs, 1)) 0; } /* a bigger target */
  .trk i { position: absolute; inset: 0 auto 0 0; width: calc(var(--v, .5) * 100%); border-radius: inherit; background: var(--track-gradient); }
  .trk b { position: absolute; top: 50%; left: calc(var(--v, .5) * (100% - 12px * var(--cs, 1)) + 6px * var(--cs, 1)); width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); border-radius: 50%; background: var(--hero); box-shadow: var(--seg-thumb-shadow); transform: translate(-50%, -50%); transition: left .15s var(--out); }
  .trk.mid i { display: none; } /* two-sided: no fill */
  .trk u { position: absolute; top: 50%; left: calc(var(--t) * (100% - 12px * var(--cs, 1)) + 6px * var(--cs, 1)); width: calc(2px * var(--cs, 1)); height: calc(2px * var(--cs, 1)); border-radius: 50%; background: var(--fg); opacity: .45; transform: translate(-50%, -50%); pointer-events: none; }
  .trk.drag b { transition: none; }
  .trk:focus-visible b { box-shadow: 0 0 0 calc(2px * var(--cs, 1)) var(--muted); }
  .trhint { padding-top: 0; font-size: calc(10.5px * var(--ts, 1)); }
  .taste-nav { display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); margin: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(2px * var(--cs, 1)); }
  .taste-nav .ttabs { flex: 1; margin: 0; }
  .taste-nav .taste-cog { flex: none; background: var(--hover); box-shadow: var(--key-raised); }
  .taste-nav .taste-cog:hover, .taste-nav .taste-cog[aria-expanded="true"] { background: var(--press); }
  .taste-settings .choice[aria-pressed="true"], .taste-settings .menurow { box-shadow: var(--key-raised); }
  .panel.taste-settings { width: max-content; min-width: 0; }
  .panel.flyout { z-index: 2147483647; }
  .taste-settings .menurow .mt { flex: 1; white-space: normal; }
  .chip.tog { --c: var(--line); padding-right: calc(7px * var(--cs, 1)); background: transparent; border: 0; font: inherit; font-size: calc(11.5px * var(--ts, 1)); cursor: pointer; }
  .chip.tog svg { display: none; width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); color: hsl(var(--taste-end, var(--acid-ring))); }
  .chip.tog[aria-checked="true"] { --c: hsl(var(--taste-end, var(--acid-ring)) / .7); background: hsl(var(--taste-end, var(--acid-ring)) / .12); }
  .chip.tog[aria-checked="true"] svg { display: block; }
  .meter {
    flex: 1; display: flex; gap: calc(2px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); padding: calc(3px * var(--cs, 1)); border-radius: calc(5px * var(--cs, 1));
    background: var(--soft); box-shadow: inset 0 0 0 calc(1px * var(--cs, 1)) var(--line); cursor: pointer; touch-action: none; outline: none;
  }
  .meter:focus-visible { box-shadow: inset 0 0 0 calc(1.5px * var(--cs, 1)) var(--muted); }
  .meter i { flex: 1; border-radius: calc(2px * var(--cs, 1)); background: var(--hover); transition: background .15s var(--out), box-shadow .15s var(--out); }
  .meter i.on { background: linear-gradient(180deg, hsl(var(--taste-start, var(--acid-lime)) / calc(.35 + .65 * var(--p))), hsl(var(--taste-end, var(--acid-cyan)) / calc(.35 + .65 * var(--p)))); box-shadow: 0 0 calc(6px * var(--p) * var(--p) * var(--cs, 1)) hsl(var(--taste-end, var(--acid-ring)) / calc(.6 * var(--p))); }
  .tpow b { flex: none; min-width: calc(24px * var(--cs, 1)); text-align: right; color: var(--fg); font-weight: 700; font-variant-numeric: tabular-nums; }
  /* tag weight: a small glass pill, so it reads as a strength, not part of the word */
  .chip .lv {
    flex: none; min-width: calc(13px * var(--cs, 1)); padding: 0 calc(4px * var(--cs, 1)); border-radius: 999px; text-align: center;
    font-size: calc(9px * var(--ts, 1)); line-height: calc(13px * var(--cs, 1)); font-weight: 700; font-variant-numeric: tabular-nums;
    color: var(--fg); background: color-mix(in srgb, var(--fg) 14%, transparent); box-shadow: inset 0 0 0 calc(.5px * var(--cs, 1)) color-mix(in srgb, var(--fg) 22%, transparent);
  }
  /* Less words: the same glass strength as More tags, in the heart colour */
  .chip.less {
    --k: calc(var(--s, .5) * var(--s, .5));
    background: color-mix(in srgb, var(--heart) calc(8% + 20% * var(--k)), var(--hover));
    box-shadow: 0 0 calc(10px * var(--k) * var(--cs, 1)) color-mix(in srgb, var(--heart) calc(40.5% * var(--k)), transparent);
    font-weight: 600;
    cursor: pointer;
  }
  .tpop.less .meter i.on { background: color-mix(in srgb, var(--heart) calc(35% + 65% * var(--p)), transparent); box-shadow: 0 0 calc(6px * var(--p) * var(--p) * var(--cs, 1)) color-mix(in srgb, var(--heart) calc(60% * var(--p)), transparent); }
  .chip .lk { flex: none; width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); color: var(--muted); }
  .tpop .lock.on { background: var(--press); }
  .tdisc { margin: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; }
  .tdisc .chip.tog {
    display: flex; width: 100%; justify-content: space-between; min-height: calc(21px * var(--cs, 1));
    padding-inline: calc(7px * var(--cs, 1)); border-radius: var(--r-row);
  }
  .tdisc .tnone { display: block; padding: calc(2px * var(--cs, 1)) calc(7px * var(--cs, 1)) calc(3px * var(--cs, 1)); }
  .chip.q { --c: var(--line); background: transparent; }
  .chip.fresh { animation: pop .35s var(--spring); }
  /* a tag whose strength just changed: one flash, where it is now */
  .chip.moved { animation: tagflash .9s var(--out); }
  @keyframes tagflash { 0%, 35% { box-shadow: 0 0 0 calc(2px * var(--cs, 1)) hsl(var(--taste-end, var(--acid-ring)) / .9), 0 0 calc(10px * var(--cs, 1)) hsl(var(--taste-end, var(--acid-ring)) / .6); } }
  .chip .ct { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chip .x { flex: none; display: grid; place-items: center; width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted); cursor: pointer; }
  .chip .x svg { width: calc(8px * var(--cs, 1)); height: calc(8px * var(--cs, 1)); }
  .chip .x:hover, .chip .x:focus-visible { background: var(--press); color: var(--fg); outline: none; }
  /* a suggestion: the word, then two worded choices */
  .trow { display: flex; align-items: center; gap: calc(4px * var(--cs, 1)); min-height: calc(24px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)); font-size: calc(11.5px * var(--ts, 1)); }
  .trow .tw { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .tbtn {
    flex: none; display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)) calc(7px * var(--cs, 1)); border: 0; border-radius: var(--r-pill);
    background: var(--hover); color: var(--fg); font: inherit; font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; cursor: pointer;
  }
  .tbtn svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); }
  .tbtn:hover, .tbtn:focus-visible { background: var(--press); outline: none; }
  .tnone { padding: calc(3px * var(--cs, 1)) calc(9px * var(--cs, 1)); color: var(--muted); font-size: calc(11px * var(--ts, 1)); white-space: normal; }
  .tgo {
    margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(4px * var(--cs, 1)) calc(10px * var(--cs, 1)); border: 0; border-radius: var(--r-pill);
    background: var(--press); color: var(--fg); font: inherit; font-size: calc(11.5px * var(--ts, 1)); font-weight: 600; cursor: pointer;
  }
  .tgo:hover { background: var(--hover); }
  .tgo:disabled { opacity: .6; cursor: default; }
  /* Mix: a horizontal version of the feed switch */
  .mix { display: flex; gap: calc(2px * var(--cs, 1)); margin: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(2px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); }
  .mix button {
    flex: 1; min-height: calc(22px * var(--cs, 1)); padding: 0 calc(6px * var(--cs, 1)); border: 0; border-radius: var(--r-pill); background: transparent;
    color: var(--muted); font: inherit; font-size: calc(11px * var(--ts, 1)); font-weight: 600; cursor: pointer; transition: background .2s, color .2s;
  }
  .mix button:hover { color: var(--fg); }
  .mix button[aria-checked="true"], .ttabs button[aria-selected="true"] { background: var(--seg-thumb, var(--thumb)); color: var(--seg-on, var(--fg)); box-shadow: var(--seg-thumb-shadow); }
  /* why the clip on screen is here */
  .twhy { display: grid; grid-template-columns: max-content minmax(0, 1fr); align-items: center; overflow: hidden; gap: calc(6px * var(--cs, 1)); margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(5px * var(--cs, 1)) calc(8px * var(--cs, 1)); border-radius: var(--r-row); background: var(--hover); font-size: calc(11px * var(--ts, 1)); }
  /* the label sits on the first row of tags: one line height for text and tags */
  .twhy { line-height: 1.35; }
  .queue-status { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 5px 9px; color: var(--muted); font-size: calc(11px * var(--ts)); }
  .queue-status .tlink { flex: none; }
  .root #panel .note { max-width: none; padding: 8px 10px; line-height: 1.45; }
  .root #panel .choice { padding-inline: 10px; white-space: normal; }
  .root #panel .back { font-weight: 600; }
  .twhy:has(.chips) > b { align-self: start; line-height: calc(19px * var(--cs, 1)); padding: 0; }
  .twhy > b { font-weight: 700; }
  .twhy > span { color: var(--muted); min-width: 0; }
  .twhy .chips { min-width: 0; gap: calc(3px * var(--cs, 1)); padding: 0; }
  .twhy .chip.more { cursor: default; box-sizing: border-box; height: calc(19px * var(--cs, 1)); padding-block: 0; padding-inline: calc(6px * var(--cs, 1)); font-size: calc(10.5px * var(--ts, 1)); line-height: 1; --glow-alpha: calc(.24 * var(--power)); }
  :is(.twhy, .trhint) .xlogo { display: inline-block; width: .9em; height: .9em; margin: 0 .1em; vertical-align: -.12em; color: var(--fg); }
  .tfoot { display: flex; align-items: center; justify-content: space-between; gap: calc(6px * var(--cs, 1)); margin: calc(8px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding-top: calc(6px * var(--cs, 1)); border-top: calc(1px * var(--cs, 1)) solid var(--line); color: var(--muted); font-size: calc(10.5px * var(--ts, 1)); }
  .tlink { flex: none; padding: 0; border: 0; background: transparent; color: var(--fg); font: inherit; font-weight: 600; cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
  .tlink[data-sure] { color: var(--heart); }
  .act.noted .dot { animation: noted 1.4s ease-out; }
  @keyframes noted { 0% { opacity: 0; transform: scale(.4); } 15% { opacity: 1; transform: scale(1.25); } 70% { opacity: 1; transform: none; } 100% { opacity: 0; } }
  .act.pop-in svg { animation: beat .45s var(--spring); }
  /* Tailored's controls wear your palette (Algorithm manager → palette); the icon keeps its colour */
  .root .rail #taste:is(:hover, :focus-visible, [aria-expanded="true"]),
  .seg button[data-mode="tailored"]:is(:hover, :focus-visible) { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .55), hsl(var(--taste-end) / .5)); }
  .seg button[data-mode="tailored"] svg { grid-area: 1 / 1; }
  .seg button[data-mode="tailored"][aria-checked="false"] svg { color: hsl(var(--taste-start)); }
  .seg button[data-mode="tailored"][aria-checked="false"] svg.g2 { color: hsl(var(--taste-end)); -webkit-mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); }
  .seg button[data-mode="tailored"][aria-checked="true"] svg.g2 { display: none; }
  .seg:has(button[data-mode="tailored"][aria-checked="true"]) .thumb { background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); }
  .rail #taste[aria-expanded="true"] svg { animation: beat .45s var(--spring); }
  /* Algorithm manager: the icon and its tip wear the taste gradient (two stacked copies, the top one masked) */
  .rail #taste svg { grid-area: 1 / 1; color: hsl(var(--taste-start)); }
  .rail #taste svg.g2 { color: hsl(var(--taste-end)); -webkit-mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); }
  .root .rail #taste:is(:hover, :focus-visible, [aria-expanded="true"]) svg { color: var(--fg); }
  @keyframes beat { 30% { transform: scale(1.35); } }

  /* feed switch */
  .seg { position: relative; display: flex; flex-direction: column; align-items: center; gap: calc(1px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); cursor: default; flex: none; }
  .seg .thumb {
    position: absolute; left: 0; right: 0; top: calc(1px * var(--cs, 1)); height: 0; border-radius: var(--r-pill); background: var(--seg-thumb, var(--thumb));
    box-shadow: var(--seg-thumb-shadow); transition: top .3s var(--spring);
  }
  .seg button {
    position: relative; display: grid; place-items: center; width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); padding: 0; border: 0; border-radius: var(--r-pill);
    background: transparent; color: var(--muted); cursor: pointer; transition: color .2s;
  }
  .seg button svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .seg button:hover { color: var(--fg); }
  /* the selected feed: its circle a little wider than the strip, the strip itself keeps its size */
  .seg button[aria-checked="true"] { color: var(--seg-on, var(--fg)); }
  .seg button[aria-checked="true"] svg { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); }

  /* time */
  .time.hrs { font-size: calc(8.4px * var(--ts, 1)); letter-spacing: -.07em; }
  .time { position: relative; display: grid; justify-items: center; gap: 0; padding: calc(1px * var(--cs, 1)) 0; font-size: calc(11px * var(--ts, 1)); font-weight: 700; letter-spacing: -.05em; white-space: nowrap; font-variant-numeric: tabular-nums; cursor: inherit; }
  .time span:last-child { color: var(--muted); font-weight: 500; }
  .rail > .time { cursor: pointer; } /* click: change the wheel skip */

  /* progress bar: a short centred line, low-key until you use it; then its ends and times show */
  .seek {
    position: fixed; z-index: 2147483646; left: 50%; bottom: calc(6px * var(--cs, 1)); transform: translateX(-50%);
    width: min(calc(300px * var(--cs, 1)), calc(100vw - 260px)); height: 22px;
    display: flex; align-items: flex-end; padding-bottom: 4px; box-sizing: border-box; cursor: pointer; touch-action: none;
  }
  .track { position: relative; width: 100%; height: calc(2.5px * var(--cs, 1)); border-radius: var(--r-pill); opacity: .5; background: var(--seek-track); transition: height .18s var(--out), opacity .18s var(--out), box-shadow .18s var(--out); }
  .seek:is(:hover, .dragging, :focus-visible) .track { height: calc(5px * var(--cs, 1)); opacity: 1; box-shadow: 0 0 0 1px var(--line); }
  .fill, .buffered, .ghost { border-radius: inherit; }
  .seek .end {
    position: absolute; bottom: 0; color: var(--on-video); filter: var(--halo-soft);
    font-size: calc(10px * var(--ts, 1)); font-weight: 600; line-height: 12px; font-variant-numeric: tabular-nums; opacity: 0; pointer-events: none; transition: opacity .15s;
  }
  .seek .end.a { right: calc(100% + 8px); }
  .seek .end.b { left: calc(100% + 8px); }
  .seek:is(:hover, .dragging, :focus-visible) .end { opacity: .9; }
  .buffered, .ghost, .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; }
  .buffered { background: var(--seek-buffer); }
  /* where a click would land: a faint fill up to the pointer */
  .ghost { background: var(--seek-buffer); opacity: 0; transition: opacity .12s; }
  .seek:hover .ghost { opacity: 1; }
  .fill {
    background: linear-gradient(90deg, color-mix(in srgb, var(--seek-knob) 35%, var(--track-start)),
      color-mix(in srgb, var(--seek-knob) 8%, var(--track-end)));
  }
  .knob {
    position: absolute; top: 50%; left: 0; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%;
    background: var(--seek-knob); box-shadow: var(--seek-knob-shadow); transform: scale(0); transition: transform .18s var(--spring);
  }
  .seek:hover .knob, .seek.dragging .knob, .seek:focus-visible .knob { transform: scale(1); }
  .hovertime {
    position: absolute; bottom: 18px; left: 0; transform: translateX(-50%); padding: 3px 7px; border-radius: 8px;
    background: var(--hero); color: var(--hero-fg); font-size: calc(11px * var(--ts, 1)); font-weight: 600; font-variant-numeric: tabular-nums;
    opacity: 0; pointer-events: none; transition: opacity .12s; white-space: nowrap;
  }
  .seek:hover .hovertime, .seek.dragging .hovertime { opacity: 1; }
  /* ⟲ left of the bar, ⟳ and the step right of it: small glass pills past the end times, faint like the bar until used */
  .seekctl {
    position: fixed; z-index: 2147483646; left: 0; top: 0; /* placed by placeSeek: right of the end time, centred on it */
    display: flex; align-items: center; gap: calc(2px * var(--cs, 1)); padding: calc(1px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--card); box-shadow: var(--shadow); color: var(--fg);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    opacity: .4; transition: opacity .18s var(--out);
  }
  .seek:is(:hover, .dragging, :focus-visible) ~ .seekctl, .seekctl:is(:hover, :focus-within) { opacity: 1; }
  .seekctl .ib { width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); }
  .seekctl .ib svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .seekctl .sep { width: 1px; height: calc(10px * var(--cs, 1)); margin: 0 calc(1px * var(--cs, 1)); background: var(--line); }
  .seekctl .spd { color: var(--muted); }
  .svol .mx, .svol[data-level="mute"] svg:not(.mx) { display: none; }
  .svol[data-level="mute"] .mx { display: block; }
  /* asleep like the rail: the bar and its controls fade out until the mouse comes near */
  .seek, .seekctl { transition: opacity .35s var(--out); }
  .idle .seek:not(:hover):not(.dragging):not(:focus-within), .idle .seekctl:not(:hover):not(:focus-within) { opacity: 0; }
  .seekctl .spd.on { color: var(--fg); }
  .seekctl .stepb { width: auto; min-width: calc(16px * var(--cs, 1)); padding: 0 calc(4px * var(--cs, 1)); border-radius: var(--r-pill); font-size: calc(9.5px * var(--ts, 1)); font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
  .off .seekctl { display: none !important; }
  /* Hints share the compact action scale. Measure even while a toast has priority. */
  .hint-bubble, .toast, .root .notice, .gcall {
    --ts: clamp(1.1, var(--reading, 1), 1.3);
    --cs: var(--ts);
    width: max-content;
  }
  .hint-bubble {
    display: flex; align-items: center; gap: 6px; position: fixed; pointer-events: none;
    max-width: min(280px, calc(100vw - 16px)); padding: 4px 8px; border-radius: 8px;
    color: var(--fg); background: var(--tip-bg, var(--solid)); box-shadow: var(--shadow); z-index: 2147483647;
    font-size: calc(11px * var(--ts)); line-height: 1.35; font-weight: 600;
  }
  .hint-bubble span { min-width: 0; white-space: pre-line; overflow-wrap: anywhere; }
  .hint-bubble kbd { flex: none; min-width: 18px; font-size: calc(10px * var(--ts)); line-height: 16px; padding: 1px 4px; background: var(--keycap, var(--soft)); }
  .root:is(.toasting, .notips) .hint-bubble { visibility: hidden; }

  /* menus */
  .pop {
    position: fixed; z-index: 2147483647; left: 0; top: 0;
    border-radius: var(--r-pop); background: var(--menu, var(--card)); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    animation: pop .22s var(--spring);
  }
  @keyframes pop { from { opacity: 0; transform: scale(.95); } }
  .vol { display: flex; flex-direction: column; align-items: center; gap: calc(8px * var(--cs, 1)); padding: calc(10px * var(--cs, 1)) 0 calc(12px * var(--cs, 1)); width: calc(32px * var(--cs, 1)); border-radius: var(--r-pill); }
  .vtrack { position: relative; width: calc(16px * var(--cs, 1)); height: calc(96px * var(--cs, 1)); cursor: pointer; touch-action: none; border-radius: var(--r-pill); }
  .vtrack::before { content: ""; position: absolute; left: calc(6px * var(--cs, 1)); top: 0; bottom: 0; width: calc(4px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--press); }
  .vfill { position: absolute; left: calc(6px * var(--cs, 1)); bottom: 0; width: calc(4px * var(--cs, 1)); height: var(--v, 20%); border-radius: var(--r-pill); background: linear-gradient(to top, var(--track-start), var(--track-end)); }
  .vknob { position: absolute; left: calc(2px * var(--cs, 1)); bottom: calc(var(--v, 20%) - calc(6px * var(--cs, 1))); width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); border-radius: 50%; background: var(--fg); transition: transform .15s var(--spring); }
  .vtrack:hover .vknob, .dragging .vknob { transform: scale(1.15); }
  .vtrack:focus-visible { outline: calc(2px * var(--cs, 1)) solid var(--fg); outline-offset: calc(2px * var(--cs, 1)); }
  .vol output { font-size: calc(11px * var(--ts, 1)); line-height: 1; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--muted); }
  .panel { width: max-content; min-width: calc(170px * var(--cs, 1)); max-width: calc(300px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)); max-height: calc(100vh - calc(24px * var(--cs, 1))); overflow: auto; }
  .menurow, .choice, .back {
    display: flex; align-items: center; gap: calc(9px * var(--cs, 1)); width: 100%; min-height: calc(30px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1));
    border: 0; border-radius: var(--r-row); background: transparent; cursor: pointer; text-align: left; font-size: calc(12.5px * var(--ts, 1)); font-weight: 500; color: var(--fg);
    white-space: nowrap; transition: background .12s;
  }
  .menurow:hover, .choice:hover, .back:hover, .menurow:focus-visible, .choice:focus-visible, .back:focus-visible { background: var(--hover); outline: none; }
  .menurow svg, .back svg { width: calc(15px * var(--cs, 1)); height: calc(15px * var(--cs, 1)); flex: none; }
  .menurow .mt { flex: none; }
  .menurow .mv { flex: 1; min-width: 0; color: var(--muted); font-weight: 500; overflow: hidden; text-overflow: ellipsis; }
  .menurow .mv::before { content: "· "; }
  .menurow .chev { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); color: var(--muted); margin-left: auto; transition: transform .2s var(--spring); }
  .menurow:hover .chev { transform: translateX(2px); }
  .menurow .switch { margin-left: auto; }
  .back { gap: calc(6px * var(--cs, 1)); min-height: calc(28px * var(--cs, 1)); margin-bottom: calc(2px * var(--cs, 1)); }
  .choice { justify-content: space-between; gap: calc(18px * var(--cs, 1)); font-weight: 500; min-height: calc(28px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)) 0 calc(33px * var(--cs, 1)); }
  .choice .hint { margin-left: auto; padding-left: calc(10px * var(--cs, 1)); font-size: calc(11px * var(--ts, 1)); font-weight: 500; color: var(--muted); }
  .choice svg { width: calc(15px * var(--cs, 1)); height: calc(15px * var(--cs, 1)); flex: none; color: var(--fg); visibility: hidden; }
  .choice:is([aria-checked="true"], [aria-pressed="true"]) { font-weight: 600; }
  .choice:is([aria-checked="true"], [aria-pressed="true"]) svg { visibility: visible; }
  .note { max-width: calc(220px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(6px * var(--cs, 1)) calc(33px * var(--cs, 1)); color: var(--muted); font-size: calc(11px * var(--ts, 1)); white-space: normal; }
  .switch { flex: none; width: calc(26px * var(--cs, 1)); height: calc(15px * var(--cs, 1)); border-radius: var(--r-pill); background: transparent; box-shadow: inset 0 0 0 calc(1.5px * var(--cs, 1)) var(--muted); position: relative; transition: background .2s, box-shadow .2s; }
  .switch::after { content: ""; position: absolute; top: calc(2px * var(--cs, 1)); left: calc(2px * var(--cs, 1)); width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); border-radius: 50%; background: var(--muted); transition: transform .25s var(--spring), background .2s; }
  /* off: an outline; on: filled, so the state reads at a glance */
  [aria-checked="true"] > .switch { background: var(--fg); box-shadow: none; }
  [aria-checked="true"] > .switch::after { background: var(--switch-knob-on); }
  [aria-checked="true"] > .switch::after { transform: translateX(11px); }

  /* help */
  .tsz { display: flex; align-items: center; gap: calc(2px * var(--cs, 1)); margin-left: auto; }
  .tsz button { width: calc(24px * var(--cs, 1)); height: calc(24px * var(--cs, 1)); border: 0; border-radius: 50%; background: transparent; cursor: pointer; font-size: calc(15px * var(--ts, 1)); font-weight: 600; color: var(--fg); }
  .tsz button:hover { background: var(--hover); }
  .tsz button:disabled { opacity: .3; cursor: default; background: transparent; }
  .tsz .aa { min-width: calc(26px * var(--cs, 1)); text-align: center; font-size: calc(12px * var(--ts, 1)); font-weight: 700; color: var(--muted); }
  .grp { padding: calc(7px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(2px * var(--cs, 1)); font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  /* scrollbars: a thin rounded thumb on a clear track, like the glass around it */
  .root, .root * { scrollbar-width: thin; scrollbar-color: var(--press) transparent; }
  .root ::-webkit-scrollbar { width: calc(6px * var(--cs, 1)); height: calc(6px * var(--cs, 1)); }
  .root ::-webkit-scrollbar-track { background: transparent; }
  .root ::-webkit-scrollbar-thumb { border-radius: var(--r-pill); background: var(--press); border: 1px solid transparent; background-clip: padding-box; }
  .root ::-webkit-scrollbar-corner { background: transparent; }
  .help:focus { outline: none; }
  .help {
    position: fixed; z-index: 2147483647; left: 0; top: 0; width: calc(680px * var(--cs, 1));
    overflow: auto; overscroll-behavior: contain;
    padding: calc(4px * var(--cs, 1)); border-radius: var(--r-pop);
    background: var(--menu, var(--card)); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    animation: hin .2s var(--out);
  }
  @keyframes hin { from { opacity: 0; } } /* a plain fade: its scale is set by placeHelp */
  /* wheel guide: the start tour over the real controls */
  .guide { position: fixed; inset: 0; z-index: 2147483647; pointer-events: none; }
  /* the same on every look and theme: white ring and a dark label, readable on any frame */
  .guide { transition: opacity .35s var(--out); }
  .guide.ending { opacity: 0; }
  .gring { position: fixed; border-radius: 50%; border: calc(1.5px * var(--cs, 1)) solid var(--guide-ring); box-shadow: var(--guide-ring-shadow);
    animation: gring .35s var(--spring) both; animation-delay: var(--d); }
  @keyframes gring { from { opacity: 0; } } /* fades in place: no zoom */
  .gcall { position: fixed; display: flex; align-items: center; gap: calc(7px * var(--cs, 1)); padding: calc(5px * var(--cs, 1)) calc(11px * var(--cs, 1)) calc(5px * var(--cs, 1)) calc(8px * var(--cs, 1)); border-radius: var(--r-pill); white-space: nowrap;
    background: var(--guide-bg); color: var(--guide-fg); box-shadow: var(--guide-shadow); text-shadow: none;
    font-size: calc(12px * var(--ts, 1)); font-weight: 500; animation: gin .3s var(--out) both; animation-delay: calc(var(--d) + .1s); }
  /* tour: one control at a time, its ring and label in and out together */
  .guide.tour :is(.gring, .gcall) { animation: gstep var(--step) var(--out) both; animation-delay: var(--d); }
  @keyframes gstep { 0% { opacity: 0; } 12% { opacity: 1; } 88% { opacity: 1; } 100% { opacity: 0; } }
  .gcall b { font-weight: 700; }
  .gcall svg { width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); flex: none; }

  .gcall .up, .gcall .dn { color: var(--guide-muted); }
  @keyframes gin { from { opacity: 0; transform: translateX(var(--gx, 6px)); } }
  @keyframes fade { from { opacity: 0; transform: translate(-50%, -48%) scale(.97); } }
  .help header { display: flex; align-items: center; justify-content: space-between; gap: calc(9px * var(--cs, 1)); min-height: calc(30px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)); }
  .help h2 { margin: 0; font-size: calc(14px * var(--ts, 1)); font-weight: 700; }
  .help .ver { font-size: calc(11px * var(--ts, 1)); color: var(--muted); text-decoration: none; border-radius: var(--r-tag); }
  .help .ver:hover, .help .ver:focus-visible { color: var(--fg); text-decoration: underline; text-underline-offset: 2px; }
  /* one line of small chips: the start button, then three switches (wraps on a narrow window) */
  .help .hbar { display: flex; flex-wrap: wrap; gap: calc(4px * var(--cs, 1)); padding: 0 calc(2px * var(--cs, 1)) calc(5px * var(--cs, 1)); }
  .help .hbar .menurow { flex: 1 1 auto; width: auto; min-height: calc(26px * var(--cs, 1)); gap: calc(6px * var(--cs, 1)); padding: 0 calc(8px * var(--cs, 1)); border-radius: var(--r-pill); background-color: var(--soft); box-shadow: inset 0 0 0 1px var(--line); font-size: calc(11.5px * var(--ts, 1)); }
  .help .hbar .menurow:hover, .help .hbar .menurow:focus-visible { background-color: var(--hover); }
  .help .hbar .menurow svg { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); }
  .help .hbar .menurow .mt { flex: 1; }
  .help .hbar .switch { transform: scale(.8); transform-origin: right center; }
  .help .hbar #debug-open[aria-expanded="true"] { background-color: var(--press); }
  .help .hdebug { display: grid; gap: calc(4px * var(--cs, 1)); margin: 0 calc(2px * var(--cs, 1)) calc(6px * var(--cs, 1)); padding: calc(6px * var(--cs, 1)); border-radius: var(--r-row); background-color: var(--soft); }
  .help .hdebug .dnote { color: var(--muted); font-size: calc(11px * var(--ts, 1)); }
  .help .hdebug .dlog {
    box-sizing: border-box; width: 100%; resize: vertical; border: 0; border-radius: var(--r-row); padding: calc(5px * var(--cs, 1));
    background: var(--press); color: var(--fg); font: 500 calc(10px * var(--ts, 1))/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; scrollbar-width: thin;
  }
  .help .hdebug .dact { display: flex; flex-wrap: wrap; gap: calc(4px * var(--cs, 1)); justify-content: flex-end; }
  .help .hdebug .dgap { flex: 1 1 0; }
  .help .hdebug .dstat { font-size: calc(11px * var(--ts, 1)); font-weight: 600; }
  /* a detailed recording is on: a red ring on the chip and the box, and the status says how long is left */
  .help .hdebug.rec { box-shadow: inset 0 0 0 1px var(--chili); }
  .help .hdebug.rec .dstat, .help .hbar #debug-open.rec svg { color: var(--chili); }
  .help .hbar #debug-open.rec { box-shadow: inset 0 0 0 1px var(--chili); }
  .help #ob-start { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .35), hsl(var(--taste-end) / .3)); }
  .help .hgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: calc(6px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)); }
  .help .hcard {
    display: grid; grid-template-columns: auto 1fr; align-content: start; align-items: center; gap: calc(4px * var(--cs, 1)) calc(8px * var(--cs, 1));
    padding: calc(8px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(9px * var(--cs, 1)); border-radius: var(--r-row); background: var(--soft); box-shadow: inset 0 0 0 1px var(--line);
  }
  .help .hcard h3 { grid-column: 1 / -1; display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); margin: 0 0 calc(2px * var(--cs, 1)); font-size: calc(11px * var(--ts, 1)); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
  .help .hcard h3 svg { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); }
  .help .hk { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: calc(3px * var(--cs, 1)); }
  .help .hk kbd { min-width: calc(18px * var(--cs, 1)); padding: 0 calc(5px * var(--cs, 1)); background: var(--hover); }
  .help.nokeys .hk kbd { opacity: .4; }
  .help .how { display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); padding: 0 calc(6px * var(--cs, 1)); border-radius: var(--r-tag); box-shadow: inset 0 0 0 1px var(--line); font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; line-height: 1.6; white-space: nowrap; }
  .help .how svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); flex: none; }
  .help .how:has(> svg:only-child) { padding: 0 calc(4px * var(--cs, 1)); } /* an icon alone, like Super Like */
  .help .hw { font-size: calc(11.5px * var(--ts, 1)); font-weight: 500; line-height: 1.3; }
  .help .row svg { width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); flex: none; color: var(--muted); }
  .help .row > span:first-of-type { flex: 1; }
  .help .row { display: flex; align-items: center; justify-content: space-between; gap: calc(9px * var(--cs, 1)); min-height: calc(28px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)); border-radius: var(--r-row); font-size: calc(12.5px * var(--ts, 1)); font-weight: 500; }
  .help .row > span:last-child { flex: 0 1 auto; min-width: 0; color: var(--muted); font-size: calc(11px * var(--ts, 1)); text-align: right; white-space: nowrap; }
  .help .row kbd { margin-left: calc(3px * var(--cs, 1)); }
  .help .row .plus { margin: 0 calc(1px * var(--cs, 1)) 0 calc(4px * var(--cs, 1)); font-weight: 600; }
  .help .foot { flex: 1; color: var(--muted); font-size: calc(11px * var(--ts, 1)); text-align: right; }

  /* caption group: time pill over the caption box, lower centre; drag from anywhere */
  .capgroup {
    position: fixed; z-index: 2147483646; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px;
    transition: opacity .35s var(--out), transform .35s var(--out); animation: rise .3s var(--out);
  }
  .capgroup.dim:not(.dragging) { opacity: .3; }
  .capgroup.faded:not(.dragging) { opacity: 0; transform: translateY(4px) scale(.98); }
  .capgroup.dragging { cursor: grabbing; }
  .capbox {
    background: var(--capcard); color: var(--fg); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
  }
  .capgroup { --ts: clamp(1, var(--reading, 1), 1.2); }
  .capbox { display: flex; flex-direction: column; border-radius: 16px; width: max-content; min-width: 180px; max-width: min(560px, calc(100vw - 32px)); }
  .capbox[style*="width"] { max-width: calc(100vw - 16px); } /* resized by hand */
  /* two states: folded (3 lines, or the height you dragged) and unfolded (the whole text) */
  .capgroup.short[style*="--caph"] .captext { max-height: var(--caph); }
  .capgroup.dragging[style*="--caph"] .captext { height: var(--caph); max-height: none; }
  .caphead { display: flex; align-items: center; gap: 2px; min-height: 36px; padding: 6px 8px 3px; flex-wrap: wrap; flex: none; cursor: grab; touch-action: none; user-select: none; }
  .caphead .ib { width: clamp(26px, calc(20px * var(--cs)), 34px); height: clamp(26px, calc(20px * var(--cs)), 34px); }
  .capav { width: calc(22px * var(--cs, 1)); height: calc(22px * var(--cs, 1)); margin-left: 4px; border-radius: 50%; flex: none; object-fit: cover; background: var(--soft); }
  .capuser { flex: 0 1 auto; min-width: 0; margin-left: 6px; padding: calc(1px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-tag); background: var(--tag-bg, var(--soft)); font-size: calc(12.5px * var(--ts, 1)); font-weight: 700; color: var(--fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-decoration: none; transition: background .15s; }
  .capuser:hover { background: var(--press); }
  /* resize grip in the lower right corner */
  .capbox { position: relative; }
  .capgrip { position: absolute; right: 2px; bottom: 2px; width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); color: var(--muted); opacity: 0; cursor: nwse-resize; transition: opacity .15s; }
  .capgroup:hover .capgrip { opacity: .6; }
  .capgroup .capgrip:hover, .capgroup.dragging .capgrip { opacity: 1; }
  .capgrip svg { width: 100%; height: 100%; pointer-events: none; }
  .capav[hidden] + .capuser { margin-left: 4px; }
    .caphead .ib[aria-pressed="true"] { color: var(--fg); }
  .caphead .ib[aria-pressed="true"] svg path { fill: currentColor; }
  .captext {
    max-height: var(--caph, min(150px, 30vh)); overflow: auto; overscroll-behavior: contain; padding: 2px 12px 10px; margin: 0;
    transition: max-height .35s var(--out);
    font-size: calc(12.5px * var(--ts, 1)); font-weight: 500; line-height: 1.5; letter-spacing: .005em;
    white-space: pre-wrap; overflow-wrap: anywhere; scrollbar-width: none; user-select: text; cursor: text;
  }
  /* folded to three lines on every clip until clicked open */
  .capgroup.short .captext { max-height: calc(3 * 1.5em + 12px); cursor: pointer; } /* still scrolls */
  .capgroup.full .captext { height: auto !important; max-height: 70vh !important; }
  .capbox { cursor: pointer; }
  .captext { cursor: pointer; }
  .captext b { font-weight: 700; }
  .captext i { font-style: italic; }
  .captext .emo { font-family: "Twemoji Mozilla", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif; font-style: normal; font-weight: 400; }
  .captext.long {
    -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 14px), transparent);
    mask-image: linear-gradient(to bottom, black calc(100% - 14px), transparent);
  }
  .captext::-webkit-scrollbar { display: none; }
  .captext a { color: var(--mark); text-decoration: none; border-radius: 4px; }
  .captext a:hover { text-decoration: underline; text-underline-offset: 2px; }

  /* toast */
  .toast {
    position: fixed; z-index: 2147483647; left: 0; top: 0; display: flex; align-items: center; gap: calc(6px * var(--cs, 1));
    max-width: min(280px, calc(100vw - calc(32px * var(--cs, 1)))); padding: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(5px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-pill);
    background: var(--card); color: var(--fg); box-shadow: var(--shadow); font-size: calc(12px * var(--ts, 1)); font-weight: 600; white-space: nowrap;
    -webkit-backdrop-filter: var(--toast-glass); backdrop-filter: var(--toast-glass);
    animation: pop .12s var(--out); pointer-events: none; /* a plain pop: no slide */
  }
  .toast.out { opacity: 0; transform: scale(.97); transition: opacity .15s, transform .15s; }
  /* next to its control: a tip's size, the toast's finish */
  .toast.near { gap: 4px; padding: 2px 6px 2px 4px; border-radius: 6px; font-size: calc(11px * var(--ts, 1)); }
  .toast.near svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .toast svg { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); flex: none; }
  .toast .warn { color: var(--warn); }
  .toast[data-resolution="sd"] svg { color: var(--resolution-sd); }
  .toast[data-resolution="hd"] svg { color: var(--resolution-hd); }
  .toast[data-resolution="full-hd"] svg { color: var(--resolution-full-hd); }
  .toast[data-resolution="uhd"] svg { color: var(--resolution-uhd); }
  .root .toast[data-resolution] { animation: pop .18s var(--out); }
  .toast span { min-width: 0; white-space: normal; overflow-wrap: anywhere; }
  .root .toast.clip-source {
    top: max(calc(10px * var(--cs, 1)), env(safe-area-inset-top, 0px));
    left: 50%; translate: -50% 0; animation: pop .18s var(--out);
  }
  .root.notips .clip-source, .root.off .clip-source { display: none; }
  @keyframes chipl { from { opacity: 0; transform: translateX(-6px) scale(.96); } }

  /* Translucent hardware finish. The same edge, light and depth apply throughout the viewer. */
  .root {
    --glass-ink-shadow: var(--dark-ink-shadow);
    --glass-face: linear-gradient(165deg,
      color-mix(in srgb, var(--glass-head) var(--glass-opacity), transparent),
      color-mix(in srgb, var(--glass-body) var(--glass-opacity), transparent) 47%,
      color-mix(in srgb, var(--glass-foot) var(--glass-opacity), transparent));
    --glass-rim: inset 0 calc(1px * var(--cs, 1)) 0 var(--glass-edge-top),
      inset 0 calc(-1px * var(--cs, 1)) 0 var(--glass-edge-bottom),
      inset calc(1px * var(--cs, 1)) 0 0 var(--glass-sheen), inset calc(-1px * var(--cs, 1)) 0 0 var(--glass-sheen);
    --glass-raised: var(--glass-rim), 0 calc(4px * var(--cs, 1)) calc(11px * var(--cs, 1)) var(--glass-depth);
    --key-face: linear-gradient(166deg, var(--key-top), var(--key-bottom));
    --key-raised: var(--glass-rim), 0 calc(1px * var(--cs, 1)) calc(2px * var(--cs, 1)) var(--glass-depth);
    --key-pressed: inset 0 calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1)) var(--glass-depth),
      inset 0 calc(-1px * var(--cs, 1)) 0 var(--key-lip);
  }
  .root[data-theme="light"] { --glass-ink-shadow: var(--halo-ink-shadow); }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl, .qpanel, .panel, .vol, .help, .toast, .start, .tpop, .ob-card) { text-shadow: var(--glass-ink-shadow); }
  .root[data-look="glass"] :is(.panel, .help, .tpop, .ob-card) :is(button, input, label, output) { text-shadow: var(--glass-ink-shadow); }
  .root:not([data-look="minimal"]) :is(.panel, .vol, .help, .toast, .start, .tpop, .ob-card) {
    background-color: transparent;
    background-image: var(--glass-face);
    box-shadow: var(--glass-raised);
  }
  /* the toast's surface: the glass at 25% (text and icons stay solid; the blur and ink shadow keep them readable) */
  .root:not([data-look="minimal"]) .toast {
    background-image: linear-gradient(165deg,
      color-mix(in srgb, var(--glass-head) 25%, transparent),
      color-mix(in srgb, var(--glass-body) 25%, transparent) 47%,
      color-mix(in srgb, var(--glass-foot) 25%, transparent));
  }
  .root[data-look="glass"] :where(.rail, .pill, .seekctl, .qpanel) {
    background-color: transparent;
    background-image: var(--glass-face);
    box-shadow: var(--glass-raised);
  }
  .root[data-theme="light"] .start { color: var(--fg); }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl, .qpanel) .ib:not(.hero),
  .root :is(.taste-cog, .ttabs button, .tbtn, .tgo, .tpop .pm, .taste-settings .menurow, .ob-choice),
  .root .taste-settings .choice:hover {
    background-image: var(--key-face);
    box-shadow: var(--key-raised);
  }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl) .ib:not(.hero):is(:active, [aria-expanded="true"], [aria-pressed="true"]),
  .root :is(.taste-cog[aria-expanded="true"], .ttabs button[aria-selected="true"], .taste-settings .choice[aria-pressed="true"], .tpop .pm:active) {
    background-image: linear-gradient(165deg, var(--key-well), var(--key-top));
    box-shadow: var(--key-pressed);
  }
  .root[data-look="glass"] .rail .ib.hero { box-shadow: var(--hero-shadow), var(--glass-rim); }
  .root[data-look="glass"] .capbox {
    --fg: var(--caption-ink);
    --muted: var(--caption-muted);
    background: linear-gradient(165deg,
      color-mix(in srgb, var(--caption-dark-top) var(--glass-opacity), transparent),
      color-mix(in srgb, var(--caption-dark-bottom) var(--glass-opacity), transparent));
    backdrop-filter: var(--drawer-blur);
    -webkit-backdrop-filter: var(--drawer-blur);
    box-shadow: inset 0 1px 0 var(--glass-sheen), 0 calc(2px * var(--cs, 1)) calc(6px * var(--cs, 1)) var(--glass-depth);
    text-shadow: var(--dark-ink-shadow);
  }
  .root[data-look="glass"] .caphead .ib { background-image: var(--key-face); box-shadow: var(--key-raised); }
  .root[data-look="glass"] .caphead .ib:is(:active, [aria-pressed="true"]) { box-shadow: var(--key-pressed); }
  .root :is(.ttabs, .tfield, .twhy, .trk), .root .vtrack::before { box-shadow: var(--key-pressed); }
  .root .tfield:has(.tin:focus) {
    box-shadow: inset 0 calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1)) var(--glass-depth);
  }
  .root .ttabs button[aria-selected="true"] { background-color: var(--seg-thumb, var(--thumb)); }
  .root .taste-settings .choice[aria-pressed="true"] { background-color: var(--press); }
  .root .taste-settings .menurow:active { box-shadow: var(--key-pressed); }
  .root[data-look="glass"] :is(.panel, .help) :is(.menurow, .choice):hover {
    background-image: var(--key-face);
    box-shadow: var(--glass-rim);
  }
  #panel .menurow .switch { margin-inline-start: auto; }
  .tastebox .grp { padding-top: calc(9px * var(--cs, 1)); }
  .tastebox .taste-nav { margin-bottom: calc(5px * var(--cs, 1)); }
  .taste-settings :is(.choice, .menurow) { min-height: calc(17px * var(--cs, 1)); font-size: calc(10.5px * var(--ts, 1)); font-weight: 500; }
  .root :where(.menurow, .tdisc .chip) > .switch {
    width: calc(26px * var(--cs, 1)); height: calc(14px * var(--cs, 1));
    background: var(--key-well); box-shadow: var(--key-pressed);
  }
  .root :where(.menurow, .tdisc .chip) > .switch::after {
    width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1));
    background: var(--muted); background-image: var(--key-face); box-shadow: var(--key-raised);
  }
  .root [aria-checked="true"] > .switch {
    background: linear-gradient(110deg,
      color-mix(in srgb, hsl(var(--taste-start, var(--acid-lime))) 72%, var(--key-well)),
      color-mix(in srgb, hsl(var(--taste-end, var(--acid-cyan))) 72%, var(--key-well)));
  }
  .root [aria-checked="true"] > .switch::after {
    background: var(--hero); transform: translateX(calc(12px * var(--cs, 1)));
  }
  .tdisc .chip > .switch { flex: none; }
  .tlens { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: calc(5px * var(--cs, 1)); }
  .root .tlens .chip {
    justify-content: space-between; min-width: 0; min-height: calc(24px * var(--cs, 1));
    padding: 0 calc(7px * var(--cs, 1)); border-radius: var(--r-row);
    background-image: var(--key-face); box-shadow: var(--key-raised); text-align: left;
  }
  .root .tlens .chip:is(:active, [aria-checked="true"]) {
    background-image: linear-gradient(165deg, var(--key-well), var(--key-top));
    box-shadow: var(--key-pressed);
  }
  .root .tlens .chip svg { order: 1; display: block; visibility: hidden; flex: none; }
  .root .tlens .chip[aria-checked="true"] svg { visibility: visible; }
  .tlenhint { margin-top: calc(3px * var(--cs, 1)); }
  .glass-opacity { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: calc(3px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)) calc(7px * var(--cs, 1)); }
  .glass-opacity input {
    grid-column: 1 / -1; width: 100%; min-width: 0; height: calc(14px * var(--cs, 1)); margin: 0;
    appearance: none; background: transparent; cursor: pointer;
    --opacity-track: var(--track-gradient) left center / var(--opacity-fill, 20%) 100% no-repeat var(--key-well);
  }
  .glass-opacity input::-webkit-slider-runnable-track { height: calc(5px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--opacity-track); box-shadow: var(--key-pressed); }
  .glass-opacity input::-moz-range-track { height: calc(5px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--opacity-track); box-shadow: var(--key-pressed); }
  .glass-opacity input::-webkit-slider-thumb { appearance: none; width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); margin-top: calc(-3.5px * var(--cs, 1)); border: 0; border-radius: 50%; background: var(--hero); box-shadow: var(--key-raised); }
  .glass-opacity input::-moz-range-thumb { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); border: 0; border-radius: 50%; background: var(--hero); box-shadow: var(--key-raised); }
  .glass-opacity output { color: var(--muted); font-variant-numeric: tabular-nums; }
  .panel:is(.tastebox, .taste-settings) {
    min-width: 0;
    max-width: min(calc(236px * var(--cs, 1)), calc(100vw - 16px));
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    overflow-anchor: none;
  }
  .panel.tastebox, .profile-list { scrollbar-color: var(--thumb) transparent; }
  .taste-settings .choice {
    gap: calc(6px * var(--cs, 1));
    padding-inline: calc(8px * var(--cs, 1));
  }
  .taste-settings .choice svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); }
  .taste-settings .choice > span:first-child { flex: 1; min-width: 0; white-space: normal; }

  /* onboarding: one centred chooser before viewing, then a small tour callout
     beside the real control (the one exception to "no panel over the video", DESIGN.md) */
  .ob { position: fixed; inset: 0; z-index: 2147483647; }
  .ob-scrim { position: absolute; inset: 0; background: transparent; }
  .ob.choosing .ob-scrim { background: var(--scrim); }
  .ob-card, .ob-call {
    position: absolute; display: flex; flex-direction: column; color: var(--fg);
    max-height: calc(100vh - 32px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin;
    border-radius: var(--r-pop); background: var(--menu, var(--card)); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
  }
  /* the tour is a guide: the wheel guide's one high-contrast style on every look and frame */
  .root .ob-call { --muted: var(--guide-muted); background: var(--guide-bg); color: var(--guide-fg); box-shadow: var(--guide-shadow); text-shadow: none; }
  .ob-card:focus, .ob-call:focus { outline: none; }
  .ob-card {
    left: 50%; top: 50%; transform: translate(-50%, -50%); animation: fade .2s var(--out);
    width: min(calc(236px * var(--cs, 1)), calc(100vw - 32px)); gap: calc(6px * var(--cs, 1)); padding: calc(12px * var(--cs, 1));
  }
  .ob-card h2 { margin: 0; font-size: calc(14px * var(--ts, 1)); font-weight: 700; }
  .ob-card > p, .ob-call p { margin: 0; color: var(--muted); font-size: calc(11px * var(--ts, 1)); line-height: 1.35; }
  .ob-card > p#ob-intro { margin-bottom: calc(4px * var(--cs, 1)); }
  .ob-choice {
    display: flex; align-items: flex-start; gap: calc(9px * var(--cs, 1)); width: 100%; min-height: calc(40px * var(--cs, 1));
    padding: calc(7px * var(--cs, 1)) calc(9px * var(--cs, 1)); border: 0; border-radius: var(--r-row);
    background-color: var(--soft); color: var(--fg); text-align: left; cursor: pointer; font-size: calc(12.5px * var(--ts, 1)); transition: background-color .12s;
  }
  .ob-choice:hover { background-color: var(--hover); }
  .root .ob-choice[data-mode="tailored"]:hover { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .4), hsl(var(--taste-end) / .35)); }
  .ob-choice:disabled { opacity: .55; cursor: default; }
  .ob.busy .ob-choice { cursor: progress; }
  /* hover / keyboard focus: a clear lift, a rim and full-strength text */
  .root .ob-choice { transition: background-color .14s, box-shadow .14s, transform .14s var(--out); }
  .root .ob-choice:is(:hover, :focus-visible):not(:disabled) { background-color: var(--press); box-shadow: var(--key-raised), inset 0 0 0 1px color-mix(in srgb, var(--fg) 55%, transparent); transform: translateY(-1px); outline: none; }
  .root .ob-choice:is(:hover, :focus-visible):not(:disabled) .ob-desc { color: var(--fg); }
  .root .ob-choice[data-mode="tailored"]:is(:hover, :focus-visible):not(:disabled) { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .48), hsl(var(--taste-end) / .42)); box-shadow: var(--key-raised), inset 0 0 0 1px hsl(var(--taste-start) / .85); }
  @media (prefers-reduced-motion: reduce) { .root .ob-choice:is(:hover, :focus-visible) { transform: none; } }
  .ob-choice > svg { width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); flex: none; margin-top: calc(1px * var(--cs, 1)); }
  .ob-txt { display: flex; flex-direction: column; gap: calc(2px * var(--cs, 1)); min-width: 0; }
  .ob-name { display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); font-weight: 700; }
  .ob-desc { color: var(--muted); font-size: calc(11px * var(--ts, 1)); font-weight: 500; line-height: 1.3; }
  .ob-note { color: var(--muted); font-size: calc(10px * var(--ts, 1)); font-weight: 500; line-height: 1.3; opacity: .9; }
  /* BETA: the one beta mark, on the taste gradient (Accent color) */
  .beta-tag {
    display: inline-flex; align-items: center; flex: none; padding: 0 calc(5px * var(--cs, 1)); border-radius: var(--r-tag);
    background: linear-gradient(100deg, hsl(var(--taste-start)), hsl(var(--taste-end))); color: var(--badge-ink); text-shadow: none;
    font-size: calc(8.5px * var(--ts, 1)); font-weight: 800; letter-spacing: .08em; line-height: 1.55; vertical-align: 1px; font-style: normal;
  }
  .tdisc .beta-tag, .pgrp .beta-tag, .tlenhint .beta-tag { margin-left: calc(5px * var(--cs, 1)); }
  .tastebox .thint { padding-top: 0; padding-bottom: calc(2px * var(--cs, 1)); }
  .help .beta-tag { margin-left: calc(4px * var(--cs, 1)); }
  .help .how.tailored { box-shadow: none; background: linear-gradient(135deg, hsl(var(--taste-start) / .55), hsl(var(--taste-end) / .5)); }
  .ob-err { color: var(--fg) !important; font-weight: 600; }
  .ob-exit {
    align-self: center; margin-top: calc(2px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)) calc(10px * var(--cs, 1));
    border: 0; border-radius: var(--r-pill); background: transparent; color: var(--muted); cursor: pointer;
    font-size: calc(11.5px * var(--ts, 1)); font-weight: 600;
  }
  .ob-exit:hover { background: var(--hover); color: var(--fg); }
  .ob-call {
    width: max-content; max-width: min(calc(170px * var(--cs, 1)), calc(100vw - 16px)); gap: calc(4px * var(--cs, 1));
    padding: calc(9px * var(--cs, 1)) calc(10px * var(--cs, 1)) calc(8px * var(--cs, 1)); animation: pop .22s var(--spring);
  }
  .ob-call.center { left: 50%; top: 50%; translate: -50% -50%; }
  .ob-call h3 { margin: 0; font-size: calc(12.5px * var(--ts, 1)); font-weight: 700; }
  .ob-count { color: var(--muted); font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
  .ob-call .ob-foot { font-size: calc(10px * var(--ts, 1)); }
  .ob-actions { display: flex; justify-content: flex-end; gap: calc(4px * var(--cs, 1)); margin-top: calc(4px * var(--cs, 1)); }
  .ob-act {
    min-height: calc(24px * var(--cs, 1)); padding: 0 calc(10px * var(--cs, 1)); border: 0; border-radius: var(--r-pill);
    background: transparent; box-shadow: inset 0 0 0 1px var(--guide-muted); color: var(--guide-fg); cursor: pointer; font-size: calc(11.5px * var(--ts, 1)); font-weight: 600;
  }
  .ob-act:hover { background: var(--soft); }
  .ob-act.primary { background: var(--guide-fg); box-shadow: none; color: var(--ink); }
  /* Algorithm manager step: your palette over the guide and on the ring */
  .root .ob-call.hot {
    background: linear-gradient(135deg, hsl(var(--taste-start) / .5), hsl(var(--taste-end) / .45)), var(--guide-bg);
    box-shadow: var(--guide-shadow), inset 0 0 0 1px hsl(var(--taste-start) / .6);
  }
  .ob-call.hot h3::before { content: ""; display: inline-block; width: calc(7px * var(--cs, 1)); height: calc(7px * var(--cs, 1)); margin-right: calc(6px * var(--cs, 1)); border-radius: 50%; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); vertical-align: middle; }
  .ob-ring.hot { border-color: hsl(var(--taste-start)); box-shadow: var(--guide-ring-shadow), 0 0 calc(10px * var(--cs, 1)) hsl(var(--taste-end) / .6); }
  .ob-ring {
    position: absolute; border-radius: var(--r-pop); border: calc(1.5px * var(--cs, 1)) solid var(--guide-ring);
    box-shadow: var(--guide-ring-shadow); pointer-events: none; animation: gring .35s var(--spring) both;
  }

  /* Panels use a reading scale independent of the space available to the rail. */
  .root :is(.panel, .help) {
    --cs: 1; --ts: calc(1.08 * var(--reading, 1));
    overscroll-behavior: contain;
    color: var(--fg);
    font-size: calc(12px * var(--ts, 1));
  }
  .root[data-look] :is(.panel, .help, .ob-card, .notice, .tpop, .vol) {
    background: var(--solid); text-shadow: none;
    box-shadow: var(--shadow), inset 0 0 0 1px var(--line);
  }
  .root[data-look] :is(.panel, .help, .ob-card) :is(button, input, label, output) { text-shadow: none; }
  .root[data-look] :is(.tbtn, .taste-cog, .ob-choice, .tgo) { background: var(--soft); box-shadow: none; }
  .root[data-look] :is(.tbtn, .taste-cog, .ob-choice, .tgo):hover { background: var(--hover); }
  .root[data-look] :focus-visible { outline: 2px solid var(--fg); outline-offset: -2px; }
  .root .dismiss, .root #dismiss-notice { flex: none; width: 32px; height: 32px; }
  .root .panel { width: min(302px, 100vw - 16px); min-width: 0; max-width: calc(100vw - 16px); padding: 10px; }
  .root .panel.tastebox { width: min(342px, 100vw - 16px); padding: 12px; }
  .root .panel.taste-settings, .root .panel.feedback { width: min(292px, 100vw - 16px); }
  .root .panel.flyout { width: min(220px, 100vw - 24px); max-height: min(390px, 100dvh - 24px); }
  .root .flyout .choice { padding-inline: 10px; gap: 8px; white-space: normal; }
  .root .flyout .palette-swatch { margin-left: auto; }
  .root .panel .menurow { min-height: 32px; white-space: normal; overflow-wrap: anywhere; }
  .root .panel .menurow .mt { flex: 0 1 auto; min-width: 0; }
  .panel-title { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding-inline: 9px; }
  .panel-title, .root .taste-nav, .help header { position: sticky; top: 0; background: var(--solid); z-index: 4; font-weight: 700; }
  .section-label { margin: 12px 9px 4px; color: var(--muted); font-weight: 600; font-size: calc(11px * var(--ts, 1)); }
  .root .panel, .root .help { scroll-padding-top: 54px; }
  .root .tastebox .taste-nav { display: flex; gap: 4px; align-items: center; padding-bottom: 8px; }
  .root .taste-nav .ttabs { flex: 1; display: flex; min-width: 0; }
  .root .taste-nav .ttabs button { flex: 1; min-width: 0; min-height: 34px; padding-inline: 3px; font-size: calc(11px * var(--ts, 1)); }
  .root .taste-nav .taste-cog { width: 32px; height: 32px; }
  .active-profile { font-weight: 700; padding: 6px 9px; overflow-wrap: anywhere; }
  .root .tastebox .tfield, .root .tastebox .twhy { box-shadow: none; background: var(--soft); padding: 10px; }
  .root .tastebox .grp { padding-block: 12px 5px; }
  .root .tastebox .grp i { white-space: normal; }
  .root .tastebox .tnone, .root .tastebox .twhy { font-size: calc(11px * var(--ts, 1)); line-height: 1.45; }
  .root .tastebox .tin { min-width: 0; font-size: calc(14px * var(--ts, 1)); }
  .root .tastebox :is(.tbtn, .tgo, .tlink, .chip, .profile-icon) { min-height: 28px; }
  .root .tastebox :is(.profile-icon, .chip .x) { min-width: 24px; min-height: 24px; }
  .root .help { width: min(760px, 100vw - 24px); max-height: min(820px, 100dvh - 32px); padding: 14px; }
  .root .help .hbar { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 6px; margin-block: 5px 10px; }
  .root .help .hbar .menurow { white-space: normal; padding-block: 6px; }
  .root .help .hcard { padding: 14px; line-height: 1.45; }
  .root .help .hk { justify-content: flex-start; }
  .root .help .hcard h3 { margin-bottom: 6px; }
  .root .help .hw { font-size: calc(12.5px * var(--ts)); }
  .root .help .hgrid { grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 10px; }
  .root .help header { flex-wrap: wrap; padding-bottom: 8px; }
  .root .help .hcard { grid-template-columns: minmax(0, 41%) minmax(0, 1fr); gap: 10px; overflow-wrap: anywhere; }
  .root .help .how { white-space: normal; }
  .root .help .hdebug { grid-template-columns: minmax(0, 1fr); }
  .root .help .hdebug .dlog { background: var(--ink); color: var(--guide-fg); font-size: calc(11px * var(--ts, 1)); white-space: pre-wrap; overflow-wrap: anywhere; }
  .root .help :is(.tbtn, .menurow) { min-height: 32px; }
  .root .notice {
    position: fixed; z-index: 2147483647; top: 12px; left: 50%; transform: translateX(-50%);
    display: flex; align-items: center; gap: 8px; max-width: min(420px, 100vw - 16px); font-size: calc(12px * var(--ts));
    border-radius: var(--r-row); padding: 4px 6px 4px 12px; pointer-events: auto; overflow-wrap: anywhere;
  }
  .notice a, .notice button:not(.ib) { cursor: pointer; background: transparent; border: none; color: var(--fg); font-weight: 700; text-decoration: underline; }
  .seekctl .ends { flex-direction: row; padding: 0; }
  .root .seekctl { --cs: 1.4; --ts: 1.25; padding: 4px 6px; }
  .root .seekctl :is(.ib, .ends button) { min-width: 28px; height: 28px; }
  .root .seekctl .stepb { width: auto; }
  .root .seekctl:focus-within { opacity: 1; }
  .root .rail :is(.ib, .seg button, .tune button, .ends button), .root .pill .ib { min-height: 24px; min-width: 24px; }
  .root .rail > * { flex-shrink: 0; }
  .root .rail { overflow-y: auto; scrollbar-width: thin; touch-action: pan-y; overscroll-behavior: contain; }
  @media (max-width: 600px) { .root.strip .rail :is(#play, .time) { display: none; } }
  .root.strip .rail #vol { margin-top: 2px; }
  @media (max-width: 600px) {
    .root .panel:not(.flyout, .taste-settings), .root .help {
      left: 6px !important; top: auto !important; bottom: 6px; width: calc(100vw - 12px);
      max-width: none; max-height: calc(92dvh - 12px) !important; padding: 12px;
      border-radius: 20px 20px 12px 12px;
    }
    .root .panel.tastebox[data-paired] { bottom: 170px; max-height: calc(100dvh - 182px) !important; }
    .root .panel.taste-settings { top: auto !important; left: 6px !important; bottom: 6px; width: calc(100vw - 12px); max-height: 158px !important; }
    .root .panel .menurow, .root .help .menurow { min-height: 40px; }
    .root .panel, .root .help { --cs: 1.06; --ts: min(1.32, calc(1.18 * var(--reading, 1))); }
    .root .help .hgrid { grid-template-columns: minmax(0, 1fr); }
    .root .help header .foot { display: none; }
    .root .help .hcard { gap: 10px; }
    .root .help .how { max-width: 100%; }
    .root .notice { left: 6px; top: 6px; transform: none; }
    .root .seekctl { --cs: 1; --ts: 1.18; gap: 1px; padding: 3px 5px; opacity: 1; }
    .root .seekctl .sep { display: none; }
    .root .seekctl :is(.ib, .ends button) { width: clamp(28px, 9vw, 40px); height: 36px; padding: 0; }
    .root .seekctl .ib svg, .root .seekctl .ends svg { width: 16px; height: 16px; }
    .root .rail .prefer #boost { width: 20px; right: -4px; top: -3px; }
    .root .rail :is(.ib, .seg button, .tune button), .root .pill .ib { min-height: clamp(26px, 5dvh, 38px); min-width: 34px; }
    .root .capbox { max-width: calc(100vw - 90px); }
    .root .caphead { padding-inline: 7px; row-gap: 5px; }
    .root .captext { font-size: calc(13px * var(--ts, 1)); }
  }
  .root .panel, .root .help, .root .notice { font-family: "Segoe UI", system-ui, sans-serif; font-weight: 400; }
  .root .panel :is(.tnone, .trhint, .twhy span), .root .help .hw { font-weight: 400; }
  .root .panel .menurow { font-weight: 500; }
  .root[data-look="glass"] :is(.panel, .help, .notice, .vol, .tpop, .hint-bubble) {
    background: var(--glass-face), color-mix(in srgb, var(--ink) 72%, transparent);
    box-shadow: var(--glass-raised); backdrop-filter: var(--glass);
  }
  .root :is(.panel, .help) { border-radius: 18px; }
  .root .panel .panel-title, .root .taste-nav, .root .help header {
    background: transparent; position: static;
  }
  .root .panel .menurow .mv::before { content: none; }
  .root .panel .menurow .mv { text-align: right; white-space: normal; overflow: visible; text-overflow: clip; }
  .root .panel .menurow .mv:empty { display: none; }
  .root .taste-nav { margin-inline: 0; }
  .root .taste-nav .ttabs button[aria-selected="true"] { background: var(--fg); color: var(--ink); box-shadow: none; }
  .root .taste-nav .ttabs button[aria-selected="true"]:focus-visible { outline-color: var(--ink); }
  .root .panel :is(.ttabs button, .tfield, .trk, .taste-cog) { box-shadow: none; }
  .root .help header { padding-inline: 4px; }
  .root .help header .ver { margin-left: auto; }
  .root .rail > .time { border: none; background: transparent; }
  .root .rail :is(.seg button svg, .ib svg) { min-width: 15px; min-height: 15px; }
  .root[data-look="glass"] :is(.rail:not(.idle), .pill:not(.idle), .seekctl, .capbox, .qpanel) {
    background-color: color-mix(in srgb, var(--ink) 62%, transparent);
  }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl) .ib:not(.hero):not(:hover):not([aria-pressed="true"]):not([aria-expanded="true"]) {
    background-image: none; box-shadow: none;
  }
  .root .seekctl .ends button[aria-checked="true"] { background: var(--fg); color: var(--ink); }
  .root .seekctl .ends button[aria-checked="true"]:focus-visible { outline-color: var(--ink); }
  .root .seekctl { opacity: .92; }
  .root .seekctl .stepb { white-space: nowrap; }
  .root .seekctl button:active { transform: scale(.96); }
  @media (max-height: 650px) {
    .root.strip .rail > :is(.grip, .sep, .time, #play) { display: none; }
    .root .rail { gap: 0; }
    .root .rail :is(.seg, .tune) { padding: 0; gap: 0; }
    .root .rail :is(.ib, .seg button, .tune button), .root .pill .ib {
      min-height: 24px; height: clamp(24px, 4.5dvh, 30px);
    }
    .root :is(.rail, .pill) button svg { max-width: 18px; max-height: 18px; }
    .root .rail, .root .pill { padding-block: 8px; }
  }
  @media (max-height: 530px) {
    .root .rail { flex-wrap: wrap; align-content: flex-start; gap: 2px; max-width: 130px; border-radius: var(--r-row); }
    .root .rail :is(.grip, .sep) { display: none; }
  }
  @media (max-width: 600px) {
    .root .help header .ver { display: none; }
    .root .seek .end { opacity: 1; }
    .root .seekctl .stepb { font-size: calc(9px * var(--ts, 1)); }
  }
  .touch-help { display: none; }
  .root .panel :is(.menurow, .choice, .profile-form) { scroll-margin-block: 5px; }
  .root .notice a { white-space: normal; overflow-wrap: anywhere; min-width: 0; }
  .root .notice button { flex: none; }
  .root .notice span { min-width: 0; }
  @media (max-width: 600px), (pointer: coarse) {
    .touch-help { display: block; padding: 10px; line-height: 1.5; }
    .root .panel :is(.menurow, .choice), .root .panel .tgo { min-height: 40px; }
    .root .help .hk:has(.wheel), .root .help .hk:has(.wheel) + .hw { display: none; }
    .root .help .hcard { grid-template-columns: minmax(0, 40%) minmax(0, 1fr); }
  }
  @media (hover: none) {
    .root .guide { display: none; }
    .root .ib:hover { transform: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after, svg * { transition: none !important; animation: none !important; }
  }`;

  function el(tag, attrs = {}, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.append(...children);
    return n;
  }
  const ui = (() => {
    let spdBtn = null;
    let continueButton, retryPanel, retryButton, retryPost, refreshed, retrySince = 0, retryTries = 0;
    let branchStage = null; // the step Branch your taste last showed on the locked scale
    let capOpen, syncFollow = () => {};
    let feedback, notice, helpStep, host, root, wrap, guide, startBtn, rail, pill, tuckBtn, pillTime, pillCur, pillDur, powerBtn, help, toastEl, clipSource, panel, volPop, capGroup, capBox, capText, capPin, capUser, capAv;
    let tasteBtn, tastePop, tasteSettings, obAgain;
    let tuneGroup, endsGroup, loopBtn, autoBtn, seekR, seekRR, seekVolBtn, seekPlayBtn, seekBackBtn, seekFwdBtn, stepBtn, debugBox, debugText;
    let playBtn, likeBtn, boostLikeBtn, markBtn, rtBtn, talkBtn, moreBtn, lessBtn, cogBtn, volBtn, volInput, volOut, seg, segThumb;
    let seekBar, fillEl, bufEl, ghostEl, knobEl, hoverTime, curEl, durEl, seekA, seekB;
    let glassOpacityRow, glassOpacityInput, glassOpacityOutput, clickMode, startRow, resolutionRow;
    let syncDownload = () => {};
    let mainView, subView, subTitle, subList, uiList, flyout, uiValue, subNote, speedValue, qualityValue, lookValue, gradientValue, skipRow, barRow, capRow, brightRow, tipsRow, guideRow, dlRow, themeRow, sizeMinus, sizePlus, sizeLabel;
    const menus = () => [[panel, cogBtn], [volPop, volBtn], [help, null], [tastePop, tasteBtn], [feedback, lessBtn]];
    const shown = () => (settings.tucked || settings.off ? pill : rail); // powered off: the parked power button

    // within 90 px of a box's edges
    const nearBox = (b, x, y) => {
      if (!b || b.hidden) return false;
      const r = b.getBoundingClientRect();
      return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)) < 90;
    };
    const betaTag = () => el('span', { class: 'beta-tag' }, 'BETA'); // the one beta mark (gradient)
    const iconButton = (id, label, tip, icon, extra = {}) =>
      el('button', { type: 'button', class: 'ib', id, 'aria-label': label, ...(tip ? { 'data-tip': tip } : {}), ...extra }, svg(icon));

    // Rail position: nearest side, distance from it and vertical centre, as
    // fractions of the window. The hide button sits just below the rail.
    const MARGIN = 16;
    const PILL_GAP = 6;
    const railRoom = () => innerHeight - (settings.seekbar ? 92 : 0);
    // Put the rail at (left, top) and the hide button just below it.
    function putRail(left, top) {
      rail.style.left = `${left}px`;
      rail.style.top = `${top}px`;
      pill.style.left = `${left + (rail.offsetWidth - pill.offsetWidth) / 2}px`;
      pill.style.top = `${top + rail.offsetHeight + PILL_GAP}px`;
      placeCap();
    }
    // Lowest and highest rail top that keeps what shows on screen. While the
    // controls are hidden only the hide button has to fit.
    function railTops() {
      const h = rail.offsetHeight;
      const below = PILL_GAP + pill.offsetHeight;
      const hi = Math.max(8, railRoom() - h - below - 8);
      return settings.tucked && !revealed ? [8 - h - PILL_GAP, hi] : [8, hi];
    }
    // Short windows (a laptop at 600-odd px): shrink the controls until the
    // rail and its hide button fit, down to half size.
    function fitRail() {
      const base = uiScale() * SIZE_BASE;
      let f = 1;
      wrap.style.setProperty('--cs', String(base));
      rail.style.maxHeight = 'none';
      for (let i = 0; i < 3; i++) { // text scales separately, so settle in a few steps
        const need = rail.offsetHeight + PILL_GAP + pill.offsetHeight + 16;
        if (need <= railRoom()) break;
        const floor = Math.min(1, Math.max(0.5, 1 / base)); // never below --cs 1 (20 px buttons)
        f = Math.max(floor, f * (railRoom() - 16) / (need - 16));
        wrap.style.setProperty('--cs', String(base * f));
        if (f === floor) break;
      }
      rail.style.maxHeight = Math.max(90, railRoom() - pill.offsetHeight - PILL_GAP - 16) + 'px';
    }
    function place() {
      if (!rail || rail.hidden) return;
      fitRail();
      const pos = settings.pos ?? { h: 'left', x: MARGIN / innerWidth, y: 0.4 }; // default: left, a little above the middle
      const w = rail.offsetWidth; // layout size, ignores transforms
      const h = rail.offsetHeight;
      const x = clamp(pos.x * innerWidth, 8, Math.max(8, innerWidth - w - 8));
      putRail(pos.h === 'right' ? innerWidth - x - w : x, clamp(pos.y * innerHeight - h / 2, ...railTops()));
      wrap.classList.toggle('left', pos.h === 'left');
      placeSeek();
      placeMenus();
    }
    function anchorOf(r) {
      const h = r.left + r.width / 2 > innerWidth / 2 ? 'right' : 'left';
      return {
        h,
        x: (h === 'right' ? innerWidth - r.right : r.left) / innerWidth,
        y: (r.top + r.height / 2) / innerHeight,
      };
    }
    // Drag the rail by any non-button area, or the hide button itself; the
    // two move together.
    const interactive = (t) => t instanceof Element && !!t.closest('button, input');
    function makeDraggable(box) {
      let start = null;
      let swallow = false; // the click that ends a drag
      box.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || (box === rail && interactive(origin(e)))) return;
        start = { x: e.clientX, y: e.clientY, left: rail.offsetLeft, top: rail.offsetTop, id: e.pointerId, moved: false };
        e.preventDefault();
      });
      // on the window: the pointer leaves a small box before a drag starts
      addEventListener('pointermove', (e) => {
        if (!start) return;
        if (!e.buttons) return end();
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (!start.moved && Math.hypot(dx, dy) < 4) return;
        if (!start.moved) {
          start.moved = true;
          box.setPointerCapture(start.id);
          box.classList.add('dragging');
          closeAll(false);
        }
        const left = clamp(start.left + dx, 8, innerWidth - rail.offsetWidth - 8);
        putRail(left, clamp(start.top + dy, ...railTops()));
        wrap.classList.toggle('left', left + rail.offsetWidth / 2 < innerWidth / 2);
      });
      const end = () => {
        if (!start) return;
        const moved = start.moved;
        start = null;
        box.classList.remove('dragging');
        if (!moved) return;
        swallow = true;
        setTimeout(() => (swallow = false), 0);
        const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = rail;
        settings.pos = anchorOf({ left, top, width, height, right: left + width });
        saveSettings();
        place();
      };
      addEventListener('pointerup', end, true);
      addEventListener('pointercancel', end, true);
      addEventListener('blur', end);
      box.addEventListener('click', (e) => {
        if (!swallow) return;
        swallow = false;
        e.preventDefault();
        e.stopPropagation();
      }, true);
      // double-click on the rail resets the position
      if (box === rail) box.addEventListener('dblclick', (e) => {
        if (interactive(origin(e))) return;
        settings.pos = null;
        saveSettings();
        place();
      });
    }

    function syncPlay() {
      if (!playBtn) return;
      const v = currentVideo();
      const paused = !v || v.paused;
      wrap.classList.toggle('paused', paused);
      if (playBtn.dataset.state === String(paused)) return;
      playBtn.dataset.state = String(paused);
      for (const b of [playBtn, seekPlayBtn]) {
        if (!b) continue;
        b.replaceChildren(svg(paused ? P.play : P.pause));
        b.setAttribute('aria-label', paused ? 'Play' : 'Pause');
        b.dataset.tip = paused ? 'Play   Space' : 'Pause   Space';
      }
    }
    let unmuteTo = 0.2;
    function syncVolume() {
      if (!volBtn) return;
      const v = settings.volume;
      const percent = Math.round(v * 100);
      const level = v > 0.5 ? 'high' : v > 0.15 ? 'low' : 'min';
      if (seekVolBtn) {
        seekVolBtn.dataset.level = v === 0 ? 'mute' : level;
        seekVolBtn.setAttribute('aria-label', v === 0 ? 'Unmute' : `Mute (volume ${percent}%)`);
        seekVolBtn.dataset.tip = `${v === 0 ? 'Unmute' : `Mute · ${percent}%`} · wheel: volume`;
      }
      volInput.style.setProperty('--v', `${v * 100}%`);
      volInput.setAttribute('aria-valuenow', String(percent));
      volInput.setAttribute('aria-valuetext', `${percent}%`);
      volOut.value = `${percent}`;
      volBtn.dataset.level = level;
      volBtn.setAttribute('aria-label', `Volume ${percent}%`);
      volBtn.dataset.tip = `Volume · ${percent}%`;
    }
    function syncFeed() {
      if (!seg) return;
      const mode = feedNow();
      if (moreBtn.hidden !== (mode !== 'tailored')) { moreBtn.hidden = lessBtn.hidden = tuneGroup.hidden = mode !== 'tailored'; place(); }
      const tasteHide = mode !== 'tailored' && !tasteShown; // the tour shows it in any feed
      if (tasteBtn.hidden !== tasteHide) { tasteBtn.hidden = tasteHide; place(); }
      const picked = String(mode === 'tailored' && (tailored.init(), tailored.isMarked(currentTweetId())));
      if (moreBtn.getAttribute('aria-pressed') !== picked) moreBtn.setAttribute('aria-pressed', picked);
      for (const b of seg.querySelectorAll('button')) {
        const yes = b.dataset.mode === mode;
        if (b.getAttribute('aria-checked') !== String(yes)) {
          b.setAttribute('aria-checked', String(yes));
          b.tabIndex = yes ? 0 : -1;
        }
        if (yes && b.offsetHeight) {
          const out = (segThumb.offsetWidth - b.offsetWidth) / 2; // as tall as it is wide
          segThumb.style.top = `${b.offsetTop - out}px`;
          segThumb.style.height = `${b.offsetHeight + 2 * out}px`;
        }
      }
    }
    let lastActions = '';
    let likeClip = '';
    function syncActions() {
      if (!likeBtn || !inViewer()) return;
      const a = actionState();
      if (quickOpen()) syncQuick(a);
      const id = currentTweetId();
      if (id !== likeClip) {
        likeClip = id;
        clearTimeout(likeBtn.flashTimer);
        likeBtn.classList.remove('flash', 'pop-in');
      }
      if (!feedback.hidden && (feedback.dataset.clip !== id || feedNow() !== 'tailored')) closeAll(true);
      boostLikeBtn.hidden = feedNow() !== 'tailored' || tailored.isNudged(id);
      const key = JSON.stringify(a);
      if (key === lastActions) return;
      lastActions = key;
      likeBtn.setAttribute('aria-pressed', String(a.liked));
      likeBtn.setAttribute('aria-disabled', String(!a.canLike));
      likeBtn.setAttribute('aria-label', a.liked ? 'Unlike on X' : 'Like on X');
      markBtn.setAttribute('aria-pressed', String(a.marked));
      markBtn.setAttribute('aria-disabled', String(!a.canMark));
      markBtn.setAttribute('aria-label', a.marked ? 'Remove bookmark' : 'Bookmark');
      rtBtn.setAttribute('aria-pressed', String(a.reposted));
      rtBtn.setAttribute('aria-disabled', String(!a.canRepost));
      rtBtn.setAttribute('aria-label', a.reposted ? 'Undo repost' : 'Repost');
    }
    function pulse(kind, on) {
      if (kind === 'like') likeClip = currentTweetId();
      lastActions = '';
      const b = { like: likeBtn, bookmark: markBtn, repost: rtBtn }[kind];
      b.setAttribute('aria-pressed', String(on));
      b.classList.remove('pop-in');
      void b.offsetWidth;
      if (on) b.classList.add('pop-in');
      b.classList.add('flash');
      clearTimeout(b.flashTimer);
      b.flashTimer = setTimeout(() => b.classList.remove('flash'), 900);
    }
    function pulseTailored(kind) {
      const bs = kind === 'more' ? [moreBtn, quick?.querySelector('#qsuper')] : [lessBtn];
      for (const b of bs) {
        if (!b) continue;
        b.classList.remove('pop-in', 'flash');
        void b.offsetWidth;
        b.classList.add('pop-in', 'flash');
        clearTimeout(b.flashTimer);
        b.flashTimer = setTimeout(() => b.classList.remove('flash'), 900);
      }
    }
    // The Taste box: what Tailored has learned, as tags you can edit.
    let tasteSeen = new Set();
    let tasteTune = null; // 'more:<tag>' / 'less:<word>': the tag whose strength is open
    let wheelTasteTune = null;
    let lockAsk = null; // { name, until }: a profile switch that replaces locked tags, asked once
    let tasteFlash = null; // the tag whose strength just changed: it flashes once where it lands
    let wheelTasteAt = -Infinity;
    let wheelTasteClose;
    let adjustTasteWheel;
    const tasteOrder = { more: null, less: null }; // each list's order, frozen while one of its tags is adjusted
    let tasteTab = 'steer';
    let tasteClearUntil = 0;
    let tasteClearTimer;
    let hiddenCreatorsOpen = false;
    let steeringOptionsOpen = false;
    let profileRename = '';
    let tasteInput = null;
    function editingTaste() {
      return !!tasteInput?.isConnected && !tastePop.hidden;
    }
    function clearWheelTaste() {
      clearTimeout(wheelTasteClose);
      wheelTasteTune = null;
      wheelTasteAt = -Infinity;
    }
    function tagTuneKey(target) {
      const tag = target?.closest?.(':is(.chip, .tpop)[data-tag]');
      if (!tag || !tastePop.contains(tag)) return null;
      return `${tag.classList.contains('less') ? 'less' : 'more'}:${tag.dataset.tag}`;
    }
    function wheelTaste(event) {
      const key = tagTuneKey(event.target);
      if (!key || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      event.stopPropagation();
      clearTimeout(wheelTasteClose);
      const now = performance.now();
      if (wheelTasteTune === key && now - wheelTasteAt < 120) return;
      wheelTasteTune = key;
      wheelTasteAt = now;
      if (tasteTune !== key) {
        tasteTune = key;
        renderTaste();
        placeMenus();
      }
      adjustTasteWheel?.(event.deltaY < 0 ? 1 : -1);
    }
    function leaveWheelTaste(event) {
      const key = wheelTasteTune;
      if (!key || tagTuneKey(event.target) !== key || tagTuneKey(event.relatedTarget) === key) return;
      clearTimeout(wheelTasteClose);
      wheelTasteClose = setTimeout(() => {
        if (wheelTasteTune !== key || tasteTune !== key || tastePop.hidden) return;
        clearWheelTaste();
        if (tastePop.querySelector('.tpop:focus-within, .tpop .meter.drag')) return;
        tasteTune = null;
        renderTaste();
        placeMenus();
      }, 320);
    }
    // Keep the actual input and its selection intact while the clip changes.

    function refreshTaste() {
      if (!tastePop || tastePop.hidden) return;
      tastePop.querySelector('.bstatus')?.dispatchEvent(new Event('branchstage'));
      if (wheelTasteTune && wheelTasteTune === tasteTune) return;
      if (tastePop.querySelector('.meter.drag, .trk.drag')) return; // never under a drag
      if (editingTaste()) {
        if (root.activeElement !== tasteInput) tasteInput.focus({ preventScroll: true });
        return;
      }
      const focusedTab = root.activeElement?.dataset.tab;
      const onCog = root.activeElement?.id === 'taste-cog';
      if (tasteTab === 'profiles' && root.activeElement?.closest('.profile-picker')) return;
      const onMeter = tastePop.querySelector('.meter:focus') ? '.meter' : tastePop.querySelector('.trk:focus')?.getAttribute('aria-label');
      renderTaste(true);
      placeMenus();
      if (focusedTab) tastePop.querySelector('[aria-selected=true]')?.focus({ preventScroll: true });
      if (onCog) tastePop.querySelector('#taste-cog')?.focus({ preventScroll: true });
      if (onMeter) tastePop.querySelector(onMeter === '.meter' ? '.meter' : `.trk[aria-label="${onMeter}"]`)?.focus({ preventScroll: true });
    }
    // The Algorithm manager: what steers Tailored, all editable in place.
    //   More of: tag field; click a tag to set its strength 1-10 on a 10-step bar
    //   Less of: tag field; Hidden creators; From this video: add as tag / search once
    //   Searching: what Tailored is looking for on X now
    function renderTaste(live) {
      if (!tastePop) return;
      const keep = tastePop.dataset.tab === tasteTab ? tastePop.scrollTop : 0; // a redraw keeps your place in a long list; a new tab starts at the top
      tastePop.dataset.tab = tasteTab;
      queueMicrotask(() => { tastePop.scrollTop = keep; });
      adjustTasteWheel = null;
      tailored.init();
      const redraw = () => { renderTaste(); placeMenus(); };
      const refocus = (sel) => tastePop.querySelector(sel)?.focus({ preventScroll: true });
      const xBtn = (label, onClick) => {
        const b = el('button', { type: 'button', class: 'x', 'aria-label': label, tabindex: '-1' }, svg(P.close));
        b.onclick = (e) => { e.stopPropagation(); onClick(); redraw(); };
        return b;
      };
      const chip = (text, kind, onRemove, label) => el('span', { class: `chip ${kind}` }, el('span', { class: 'ct' }, text), xBtn(`Remove ${label ?? text}`, onRemove));
      const paintTag = (c, level) => {
        c.style.setProperty('--s', String(level / 10));
        c.classList.toggle('max', level === 10);
        c.querySelector('.lv').textContent = String(level);
      };
      const strengthChip = (w, kind, level, onRemove) => {
        const c = onRemove ? chip(w, kind, onRemove) : el('span', { class: `chip ${kind}` }, el('span', { class: 'ct' }, w));
        c.insertBefore(el('b', { class: 'lv', 'aria-hidden': 'true' }), onRemove ? c.lastChild : null);
        c.dataset.strengthTag = w;
        c.dataset.strengthKind = kind;
        paintTag(c, level);
        return c;
      };
      // a tag field: chips, then the input; Backspace in an empty input removes the last chip
      const field = (chips, placeholder, onAdd, onPop, kind) => {
        const id = `taste-add-${kind}`; // the placeholder changes once a list has tags: focus comes back by id
        const input = el('input', { type: 'text', class: 'tin', id, placeholder, maxlength: '40', spellcheck: 'false', 'aria-label': placeholder });
        input.addEventListener('focus', () => { tasteInput = input; });
        input.addEventListener('keydown', (e) => {
          e.stopPropagation();
          if (e.key === 'Tab') tasteInput = null;
          if (e.isComposing) return;
          if (e.key === 'Enter') { e.preventDefault(); if (input.value.trim()) { onAdd(input.value); redraw(); refocus(`#${id}`); } } // the tag goes on the list, never anywhere else
          if (e.key === 'Backspace' && !input.value && onPop) { onPop(); redraw(); refocus(`#${id}`); }
          if (e.key === 'Escape') closeAll(true);
        });
        const box = el('div', { class: 'tfield' }, ...chips, input);
        box.onclick = (e) => { if (e.target === box) input.focus(); };
        return box;
      };
      // A glass slider with a few stops: the stop under the pointer is the
      // value, saved once on release; arrow keys step.
      // "{X}" in a line of text: X's logo, drawn where the words mean X's feed
      const withX = (t) => t.split(/(\{X\})/).filter(Boolean).map((x) => (x === '{X}' ? svg(P.x, 'xlogo') : x));
      const range = (label, ends, value, stops, hint, onSet, centred) => {
        // Branch your taste steers by itself (Only your list, then Mostly your taste
        // after 5 swipes): no scale, one status line that pulses three times on each
        // step it takes or on a click. At 10 swipes (Some surprises) the scale is back.
        if (label === 'Your taste or surprises' && tailored.branchLocked()) {
          // two lines in the box's width: name and Active, then what it does
          const status = el('div', { class: 'bstatus', role: 'status', tabindex: '0', 'aria-label': 'Branch your taste, active: steering the algorithm' },
            el('span', { class: 'bst-name' }, 'Branch your taste'), el('span', { class: 'branch-active' }, 'Active'),
            el('span', { class: 'bst-what' }, '– Steering algorithm'));
          const pulseStatus = () => {
            for (const anim of status.getAnimations()) anim.cancel();
            if (!reducedMotion()) status.animate([{ opacity: 1 }, { opacity: 0.55 }, { opacity: 1 }], { duration: 420, iterations: 3 });
          };
          const stage = () => (tailored.steering() > 0 ? 1 : 0);
          if (branchStage != null && branchStage !== stage()) requestAnimationFrame(pulseStatus); // the branch just took a step
          branchStage = stage();
          status.addEventListener('branchstage', () => { if (stage() !== branchStage) { branchStage = stage(); pulseStatus(); } });
          status.addEventListener('click', pulseStatus);
          return [status];
        }
        const at = (v) => stops.indexOf(stops.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)));
        let i = at(value);
        const fill = el('i', {});
        const knob = el('b', {});
        const note = el('div', { class: 'tnone trhint' });
        const track = el('div', { class: `trk${centred ? ' mid' : ''}`, role: 'slider', tabindex: '0', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': String(stops.length - 1) },
          fill, ...stops.map((_, k) => el('u', { style: `--t: ${k / (stops.length - 1)}` })), knob); // a tick at each stop
        const paint = (k) => {
          const f = k / (stops.length - 1);
          track.style.setProperty('--v', String(f));
          track.setAttribute('aria-valuenow', String(k));
          track.setAttribute('aria-valuetext', hint(stops[k]).replace('{X}', 'X'));
          note.replaceChildren(...withX(hint(stops[k])));
        };
        const commit = (k) => { paint(k); if (k !== i) { i = k; onSet(stops[k]); } };
        const pos = (e) => { const r = track.getBoundingClientRect(); return clamp(Math.round(((e.clientX - r.left) / r.width) * (stops.length - 1)), 0, stops.length - 1); };
        let pending = i;
        track.addEventListener('pointerdown', (e) => {
          e.preventDefault(); e.stopPropagation();
          track.focus({ preventScroll: true });
          track.setPointerCapture?.(e.pointerId);
          track.classList.add('drag');
          pending = pos(e); paint(pending);
        });
        track.addEventListener('pointermove', (e) => { if (track.classList.contains('drag')) { pending = pos(e); paint(pending); } });
        const end = () => { if (!track.classList.contains('drag')) return; track.classList.remove('drag'); commit(pending); };
        for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) track.addEventListener(t, end);
        track.addEventListener('keydown', (e) => {
          e.stopPropagation();
          const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
          if (d) { e.preventDefault(); commit(clamp(i + d, 0, stops.length - 1)); }
          if (e.key === 'Escape') closeAll(true);
        });
        paint(i);
        if (label === 'Your taste or surprises' && !tailored.branchLocked()) branchStage = null;
        return [el('div', { class: 'trange' }, el('span', {}, ends[0]), track, el('span', {}, ends[1])), note];
      };
      // Tag chips with a 1-10 strength, for More of and Less of alike. Click a
      // chip: a small glass pop right under it (− / + / ten steps / lock).
      // Locked tags come first and keep their place; the rest go strongest
      // first, frozen while one is open so it never slips away.
      const tagList = (kind, items, onRemove, onLevel, placeholder, onAdd, onPop, live) => {
        const open = tasteTune?.startsWith(`${kind}:`) ? tasteTune.slice(kind.length + 1) : null;
        const locked = tailored.locked;
        const rank = items.map(([w, level], i) => [w, level, i]).sort((a, b) => {
          const la = locked.indexOf(a[0]);
          const lb = locked.indexOf(b[0]);
          if (la >= 0 || lb >= 0) return (la < 0 ? 1e3 : la) - (lb < 0 ? 1e3 : lb);
          return b[1] - a[1] || a[2] - b[2];
        });
        if (open && !rank.some(([w]) => w === open)) { clearWheelTaste(); tasteTune = null; }
        if (!tasteTune?.startsWith(`${kind}:`) || !tasteOrder[kind]) tasteOrder[kind] = rank.map(([w]) => w);
        const sorted = tasteTune?.startsWith(`${kind}:`) ? [...rank].sort((a, b) => (tasteOrder[kind].indexOf(a[0]) + 1 || 1e3) - (tasteOrder[kind].indexOf(b[0]) + 1 || 1e3)) : rank;
        const sel = (w) => `.chip.${kind}[data-tag="${w.replace(/["\\]/g, '\\$&')}"]`;
        const chips = sorted.map(([w, level]) => {
          const c = strengthChip(w, kind, level, () => onRemove(w));
          if (locked.includes(w)) { c.lastChild.disabled = true; c.insertBefore(svg(P.lock, 'lk'), c.querySelector('.lv')); }
          Object.assign(c.dataset, { tag: w });
          for (const [k, v2] of Object.entries({ tabindex: '0', role: 'button', 'aria-label': `${w}, strength ${level} of 10${locked.includes(w) ? ', locked' : ''}`, 'aria-expanded': String(tasteTune === `${kind}:${w}`) })) c.setAttribute(k, v2);
          const tune = (byKey) => { clearWheelTaste(); tasteTune = tasteTune === `${kind}:${w}` ? null : `${kind}:${w}`; redraw(); if (byKey) refocus(tasteTune ? (locked.includes(w) ? '.tpop .lock' : '.tpop .meter') : sel(w)); };
          c.onclick = (e) => { if (!e.target.closest('.x')) tune(false); };
          c.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tune(true); }
            if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); onRemove(w); redraw(); }
          });
          if (live && kind === 'more' && !tasteSeen.has(w)) c.classList.add('fresh'); // just learned
          if (tasteFlash?.key === `${kind}:${w}` && tasteTune !== tasteFlash.key && performance.now() - tasteFlash.at < 4000) { c.classList.add('moved'); tasteFlash = null; }
          return c;
        });
        let pop = null;
        if (tasteTune?.startsWith(`${kind}:`)) {
          const w = tasteTune.slice(kind.length + 1);
          let level = sorted.find(([t]) => t === w)[1];
          const steps = Array.from({ length: 10 }, () => el('i', {}));
          const num = el('b', {}, String(level));
          const meter = el('div', { class: 'meter', role: 'slider', tabindex: '0', 'aria-label': `${w}, strength`, 'aria-valuemin': '1', 'aria-valuemax': '10' }, ...steps);
          const paint = (n) => {
            steps.forEach((s2, i) => { s2.classList.toggle('on', i < n); s2.style.setProperty('--p', String((i + 1) / 10)); });
            meter.setAttribute('aria-valuenow', String(n));
            num.textContent = String(n);
            for (const c of tastePop.querySelectorAll('[data-strength-tag]')) {
              if (c.dataset.strengthTag === w && c.dataset.strengthKind === kind) {
                paintTag(c, n);
                c.setAttribute('aria-label', `${w}, strength ${n} of 10${c.hasAttribute('aria-expanded') && tailored.locked.includes(w) ? ', locked' : ''}`);
              }
            }
          };
          const commit = (n) => {
            if (tailored.locked.includes(w)) return;
            n = clamp(n, 1, 10);
            if (n !== level) {
              level = n;
              onLevel(w, n);
              tasteFlash = { key: `${kind}:${w}`, at: performance.now() };
              for (const c of tastePop.querySelectorAll(`[data-strength-tag]`)) if (c.dataset.strengthTag === w && c.dataset.strengthKind === kind) { c.classList.remove('moved'); void c.offsetWidth; c.classList.add('moved'); }
            }
            paint(n);
          };
          adjustTasteWheel = (direction) => commit(level + direction);
          const at = (e) => { const r = meter.getBoundingClientRect(); return clamp(Math.ceil(((e.clientX - r.left) / r.width) * 10), 1, 10); };
          let pending = level;
          meter.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            if (tailored.locked.includes(w)) return;
            meter.focus({ preventScroll: true });
            meter.setPointerCapture?.(e.pointerId);
            meter.classList.add('drag');
            pending = at(e); paint(pending);
          });
          meter.addEventListener('pointermove', (e) => { if (meter.classList.contains('drag')) { pending = at(e); paint(pending); } });
          const end = () => { if (!meter.classList.contains('drag')) return; meter.classList.remove('drag'); commit(pending); };
          for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) meter.addEventListener(t, end);
          const close = () => { tasteTune = null; redraw(); refocus(sel(w)); };
          meter.addEventListener('keydown', (e) => {
            e.stopPropagation();
            const n = { ArrowRight: level + 1, ArrowUp: level + 1, ArrowLeft: level - 1, ArrowDown: level - 1, Home: 1, End: 10 }[e.key];
            if (n !== undefined) { e.preventDefault(); commit(n); }
            if (e.key >= '1' && e.key <= '9') { e.preventDefault(); commit(+e.key); }
            if (e.key === '0') { e.preventDefault(); commit(10); }
            if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); close(); }
          });
          const step = (d, label, icon) => {
            const b = el('button', { type: 'button', class: 'pm', 'aria-label': `${label} ${w}` }, svg(icon));
            b.disabled = locked.includes(w);
            b.onclick = (e) => { e.stopPropagation(); commit(level + d); };
            return b;
          };
          const isLocked = locked.includes(w);
          meter.setAttribute('aria-disabled', String(isLocked));
          if (isLocked) meter.tabIndex = -1;
          const lock = el('button', { type: 'button', class: `pm lock${isLocked ? ' on' : ''}`, 'aria-pressed': String(isLocked), 'aria-label': isLocked ? `Unlock ${w}: sort by strength` : `Lock ${w} in place` }, svg(isLocked ? P.lock : P.unlock));
          lock.onclick = (e) => { e.stopPropagation(); tailored.toggleLock(w, kind); tasteOrder[kind] = null; redraw(); refocus('.tpop .lock'); };
          // send the tag to the other list: More of -> Less of, Less of -> More of
          const move = el('button', { type: 'button', class: 'pm move', 'aria-label': kind === 'more' ? `Move ${w} to Less of` : `Move ${w} to More of` }, svg(kind === 'more' ? P.less : P.more));
          move.disabled = isLocked;
          move.onclick = (e) => { e.stopPropagation(); tasteTune = null; tasteOrder.more = tasteOrder.less = null; if (kind === 'more') tailored.addLess(w); else tailored.addMore(w); redraw(); };
          paint(level);
          pop = el('div', { class: `tpop ${kind}`, role: 'group', 'aria-label': `${w} strength`, 'data-tag': w }, step(-1, 'Weaker', P.minus), meter, step(1, 'Stronger', P.plus), num, lock, move);
          pop.addEventListener('click', (e) => e.stopPropagation());
        }
        const box = field(chips, placeholder, onAdd, onPop, kind);
        if (pop) box.append(pop);
        return [box, pop];
      };
      // under the picked tag, over what follows (nothing moves while you adjust)
      const placePop = (box, pop) => {
        if (!pop) return;
        const c = box.querySelector(`.chip[data-tag="${pop.dataset.tag.replace(/["\\]/g, '\\$&')}"]`);
        if (!c) return;
        pop.style.left = `${clamp(c.offsetLeft + c.offsetWidth / 2 - pop.offsetWidth / 2, 4, Math.max(4, box.clientWidth - pop.offsetWidth - 4))}px`;
        pop.style.top = `${c.offsetTop + c.offsetHeight + 4}px`;
        tastePop.onclick = (e) => { if (tasteTune && !e.target.closest('.tpop, .chip.more, .chip.less')) { tasteTune = null; redraw(); } };
      };
      tastePop.onclick = null;
      const tabs = el('div', { class: 'mix ttabs', role: 'tablist', 'aria-label': 'Algorithm manager' });
      for (const [id, name] of [['steer', 'Interests'], ['filter', 'Filters'], ['profiles', 'Profiles']]) {
        const b = el('button', { type: 'button', role: 'tab', 'aria-selected': String(tasteTab === id), 'data-tab': id, tabindex: id === tasteTab ? '0' : '-1' }, name);
        if (id === 'profiles') b.id = 'taste-profile';
        b.onclick = () => {
          tasteTab = id;
          tasteTune = null;
          profileRename = '';
          tasteInput = null;
          redraw();
          refocus('[aria-selected="true"]');
        };
        tabs.append(b);
      }
      tabs.onkeydown = e => {
        const i = Array.from(tabs.children).indexOf(e.target);
        const next = { Home: 0, End: 2, ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3 }[e.key];
        if (next !== undefined) stop(e, () => tabs.children[next].click());
      };
      // the cog: Reset saved preferences, in a small panel beside the Algorithm manager
      const settingsButton = iconButton('taste-cog', 'Algorithm manager settings', null, P.cog, {
        class: 'ib taste-cog', 'aria-haspopup': 'dialog', 'aria-expanded': String(!tasteSettings.hidden), 'aria-controls': 'taste-settings',
      });
      settingsButton.onclick = (e) => {
        if (!tasteSettings.hidden) { closeTasteSettings(true); return; }
        tasteSettings.hidden = false;
        settingsButton.setAttribute('aria-expanded', 'true');
        renderTasteSettings();
        tasteSettings.scrollTop = 0;
        if (!e.detail) tasteSettings.querySelector('#taste-wipe')?.focus({ preventScroll: true });
      };
      const tab = el('div', { class: 'taste-nav' }, tabs, settingsButton, dismissMenu());
      const active = tailored.activeProfile;
      const branchOn = tailored.branchState();
      const edited = !!active && tailored.profileEdited();
      const profile = el('div', { class: 'active-profile' }, branchOn ? 'Branch · ' + branchOn.name : active || 'Current session', edited ? ' · Unsaved changes' : '');
      const id = currentTweetId();
      const reason = tailored.reason(id);
      const source = tailored.why.get(id);
      const sourceLabel = { ranked: 'Tailored pick', replay: 'Replay', x: 'X pick' }[source] || 'Current clip';
      const why = el('div', { class: 'twhy' }, el('b', {}, sourceLabel),
        el('span', {}, ...withX(Array.isArray(reason) ? reason.join(' · ') : reason || 'Waiting for clip details')));
      const count = tailored.stats.ranked;
      const status = el('div', { class: 'queue-status' },
        el('span', {}, count ? `Tailored queued ${count} clip${count === 1 ? '' : 's'}` : 'No clips ranked yet'));
      if (id && !source && feedNow() === 'tailored') {
        const reload = el('button', { type: 'button', class: 'tlink' }, 'Reload feed');
        reload.onclick = () => { if (switchFeed('tailored', true)) closeAll(false); };
        status.append(reload);
      }
      const header = [tab, profile, why, status];
      const noted = [...tailored.profile.posts.values()].filter((e) => !e.saved).length;
      const reset = el('button', { type: 'button', class: 'tlink' }, 'Restart session');
      reset.onclick = () => {
        if (!confirm('Restart learning in this tab? Your saved tags, filters and profiles stay.')) return;
        tailored.resetSession();
        redraw();
        refocus('.tfoot .tlink');
        toast('Session restarted');
      };
      const foot = el('div', { class: 'tfoot' }, el('span', {}, noted ? `Session preference based on ${noted} clip${noted === 1 ? '' : 's'}` : 'Watch or like a few clips to start'), reset);
      const pr = { ...tailored.prefs, explore: tailored.steering() };
      // Searching on X (Steer): the queued searches; × drops one
      const queries = xSearch.queries();
      const words = (q) => q.replace(/\s*filter:\w+/g, '').replace(/\s+-\S+/g, '').trim().split(' OR ').join(' · ') + (/filter:follows/.test(q) ? ' · people you follow' : ''); // exclusions stay out of sight
      const label = (q) => (WELL_KEY.test(q) ? 'More like a clip you loved' : isLongQuery(q) ? 'long · full · 15 min · 30 min · 1 hr' : words(q));
      const searches = el('div', { class: 'chips' }, ...queries.map((q) => chip(label(q), 'q', () => xSearch.removeQuery(q), `search ${label(q)}`)));
      const go = el('button', { type: 'button', class: 'tgo' }, 'Search my top tags');
      go.onclick = () => { go.textContent = tailored.searchTop() ? 'Search queued' : 'No tags yet'; go.disabled = true; setTimeout(redraw, 1500); };
      const days = Math.round(7 + 83 * pr.age ** 2);

      if (tasteTab === 'filter') {
        const [less, lessPop] = tagList('less', tailored.lessWords.map((w) => [w, tailored.lessLevels.get(w) ?? 5]), (w) => tailored.removeLess(w), (w, n) => tailored.adjustLess(w, n),
          'Word to avoid', (v) => tailored.addLess(v), tailored.lessWords.length ? () => tailored.removeLess(tailored.lessWords[tailored.lessWords.length - 1]) : null);
        const hidden = [...tailored.profile.hidden];
        const people = el('div', { class: 'chips' }, ...hidden.map((id) => { const h = tailored.hiddenNames[id]; return chip(h ? `@${h}` : 'creator', 'who', () => tailored.unhideCreator(id), h ? `@${h}, show again` : 'creator, show again'); }));
        // Clip length: pick any lengths (several at once); none = any length
        const LENS = ['< 30 s', '30–60 s', '1–3 min', '3–10 min'];
        const lenChip = (name, on, onClick) => {
          const b = el('button', { type: 'button', class: 'chip tog', role: 'switch', 'aria-checked': String(on) }, svg(P.check), el('span', { class: 'ct' }, name));
          b.onclick = () => { onClick(); redraw(); refocus(`.tlens .chip[data-n="${b.dataset.n}"]`); };
          return b;
        };
        const lens = el('div', { class: 'chips tlens', role: 'group', 'aria-label': 'Clip length' },
          ...[['any', 'Any', !pr.bands, 0], ...LENS.map((name, i) => [String(i), name, !!(pr.bands & (1 << i)), pr.bands ^ (1 << i)]), ['over', 'And over', !!(pr.bands & LONG_BANDS), pr.bands & LONG_BANDS ? pr.bands & ~LONG_BANDS : pr.bands | LONG_BANDS]]
            .map(([n, name, on, next]) => { const c = lenChip(name, on, () => tailored.setPref('bands', next)); c.dataset.n = n; return c; }));
        const picked = LENS.filter((_, i) => pr.bands & (1 << i));
        const lenHint = pr.bands & LONG_BANDS ? `From ${picked.length ? ['0 s', '30 s', '1 min', '3 min'][LENS.indexOf(picked[0])] : '10 min'} and up · long-video search{BETA}` : picked.length ? `Only ${picked.join(' · ')} · the nearest lengths when none are left${pr.bands & LONG_BANDS ? ' · searches X for long videos{BETA}' : ''}` : 'Any length';
        tastePop.replaceChildren(
          ...header,
          el('div', { class: 'grp' }, 'Clip length'),
          lens,
          el('div', { class: 'tnone tlenhint' }, ...lenHint.split(/(\{BETA\})/).filter(Boolean).map((x) => (x === '{BETA}' ? betaTag() : x))),
          el('div', { class: 'grp' }, 'Post age'),
          ...range('Post age', ['Fresh', 'Any time'], pr.age, [0, 0.25, 0.5, 0.75, 1],
            (v) => `${v < 0.5 ? 'Newest first' : v === 0.5 ? 'Newer first' : v < 1 ? 'Age matters little' : 'Any age'} · searches the last ${Math.round(7 + 83 * v ** 2)} days`, (v) => tailored.setPref('age', v)),
          el('div', { class: 'grp' }, 'Less of', ...(tailored.lessWords.length ? [el('i', {}, lessPop ? '− / +, scroll or drag' : 'select to adjust')] : [])),
          less,
          ...(hidden.length ? [(() => {
            const button = el('button', { type: 'button', class: 'grp gopen', 'aria-expanded': String(hiddenCreatorsOpen), 'aria-controls': 'taste-hidden-creators' }, `Hidden creators (${hidden.length})`, svg(P.chev));
            button.onclick = () => { hiddenCreatorsOpen = !hiddenCreatorsOpen; redraw(); refocus('[aria-controls="taste-hidden-creators"]'); };
            return button;
          })(), Object.assign(people, { id: 'taste-hidden-creators', hidden: !hiddenCreatorsOpen })] : []),
          foot,
        );
        placePop(less, lessPop);
        return;
      }

      // Interests: Current clip, Your taste <-> Surprises, More discovery, More of (strength pops under the tag), From this video
      const top = tailored.topTags(32);
      const levelOf = (w, v) => tailored.levels.get(w) ?? clamp(Math.round(v * 5), 1, 10);
      const [more, morePop] = tagList('more', top.map(([w, v]) => [w, levelOf(w, v)]), (w) => tailored.removeMore(w), (w, n) => tailored.adjustTag(w, n),
        top.length ? 'Add a tag' : 'Add your first tag', (v) => tailored.addMore(v), top.length ? () => tailored.removeMore(top[top.length - 1][0]) : null, live);
      tasteSeen = new Set(top.map(([w]) => w));
      const current = tailored.pool.get(currentTweetId());
      const suggestions = [...new Set(tailored.tagWords(current?.src).map((w) => w.replace(/^#/, '')))]
        .filter((w) => !top.some(([tag]) => tag === w) && !tailored.lessWords.includes(w) && !queries.includes(`${w} filter:videos`)).slice(0, 4);
      const tbtn = (icon, text, label, onClick) => {
        const b = el('button', { type: 'button', class: 'tbtn', 'aria-label': label }, svg(icon), text);
        b.onclick = () => { onClick(); redraw(); };
        return b;
      };
      const suggestionRows = suggestions.map((w) => el('div', { class: 'trow' }, el('span', { class: 'tw' }, w),
        tbtn(P.plus, 'Tag', `Add ${w} to More of`, () => tailored.addMore(w)),
        tbtn(P.search, 'Add to search query', `Add ${w} to the search query`, () => { xSearch.forTopic(`${w} filter:videos`, `suggestion:${w}`, true); toast(`Added to search query: ${w}`, '', 'search'); })));
      const disc = el('button', { type: 'button', class: 'chip tog', role: 'switch', 'aria-describedby': 'more-discovery-hint', 'aria-checked': String(!!settings.skipRepeats) }, el('span', { class: 'ct' }, 'More discovery', betaTag()), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      disc.onclick = () => { settings.skipRepeats = !settings.skipRepeats; saveSettings(); syncPanel(); redraw(); refocus('.chip.tog'); };
      const learn = el('button', { type: 'button', class: 'chip tog learn', role: 'switch', 'aria-describedby': 'reply-text-hint', 'aria-checked': String(!!settings.learnReplies) }, el('span', { class: 'ct' }, 'Use your reply text'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      learn.onclick = () => { settings.learnReplies = !settings.learnReplies; saveSettings(); redraw(); refocus('.chip.learn'); };
      const steeringOptions = el('button', { type: 'button', class: 'grp gopen', 'aria-expanded': String(steeringOptionsOpen), 'aria-controls': 'taste-steering-options' }, 'Discovery settings', svg(P.chev));
      steeringOptions.onclick = () => {
        steeringOptionsOpen = !steeringOptionsOpen;
        redraw();
        refocus('[aria-controls="taste-steering-options"]');
      };
      // From this video: × closes it (remembered); the bare header opens it again
      const reopen = el('button', { type: 'button', class: 'grp gopen', 'aria-expanded': 'false' }, 'From this video', svg(P.chev));
      reopen.onclick = () => { settings.suggest = true; saveSettings(); redraw(); refocus('.grp .x'); };
      // while a branch is on: a slim line under Profile, Return one press away
      const branchBar = () => {
        const back = el('button', { type: 'button', class: 'tbtn', id: 'taste-branch-back' }, svg(P.undo), 'Return');
        back.setAttribute('aria-label', 'Return to original taste');
        back.onclick = () => {
          if (!tailored.leaveBranch()) return toast('Couldn’t return · reopen Profiles and retry', '', 'warn');
          toast('Back to your original taste', '', 'tailored');
          redraw(); refocus('#taste-profile');
        };
        return el('div', { class: 'bbar' }, tbadge(), el('span', {}, 'Branch on'), back);
      };
      const redrawProfile = (target = '#taste-profile') => { redraw(); refocus(tastePop.querySelector(target) ? target : '#taste-profile'); };
      if (tasteTab === 'profiles') {
        const { own } = tailored.profileList();
        const profilePanel = el('div', { class: 'profile-picker', id: 'taste-profile-panel' });
        const summary = (typed) => (typed.length ? `${typed.slice(0, 3).join(' · ')}${typed.length > 3 ? ` +${typed.length - 3}` : ''}` : 'No tags yet');
        const done = (error, ok, target) => { if (error) return showNotice(error); toast(ok, '', 'tailored'); redrawProfile(target); };
        // an action names itself in the row's second line while pointed at or focused
        const hinted = (b, sum, hint) => {
          const back = sum.textContent;
          const on = () => { sum.textContent = hint; sum.classList.add('hint'); };
          const off = () => { sum.textContent = back; sum.classList.remove('hint'); };
          b.addEventListener('pointerenter', on);
          b.addEventListener('pointerleave', off);
          b.addEventListener('focus', on);
          b.addEventListener('blur', off);
          return b;
        };
        const icon = (id, label, path, extra = {}) => el('button', { type: 'button', id, class: 'tbtn profile-icon', 'aria-label': label, ...extra }, svg(path));
        const row = ({ name, choices, prev }, key, preset) => {
          const on = name === active;
          const sum = el('span', { class: 'psum' }, preset ? preset.line : summary(choices?.typed ?? []));
          const apply = el('button', { type: 'button', class: 'menurow papply', id: `${key}-use`, 'aria-pressed': String(on), 'aria-label': `${name}${preset ? `: ${preset.typed.join(', ')}` : ''}${on ? ', active' : ''}` },
            el('span', { class: 'pmark', 'aria-hidden': 'true' }, ...(on ? [svg(P.check)] : [])),
            el('span', { class: 'pname' }, el('span', { class: 'mt' }, name), sum));
          apply.onclick = () => {
            if (on) return; // already steering; Update or Revert change it
            // switching replaces locked tags too: say so once, swap on the second press
            const lost = tailored.locksLost(name);
            if (lost.length && !(lockAsk?.name === name && Date.now() < lockAsk.until)) {
              lockAsk = { name, until: Date.now() + 5000 };
              const back = sum.textContent;
              setTimeout(() => { if (sum.classList.contains('ask')) { sum.textContent = back; sum.classList.remove('hint', 'ask'); } }, 5000);
              sum.textContent = `Replaces ${lost.length} locked tag${lost.length > 1 ? 's' : ''} · press again`;
              sum.classList.add('hint', 'ask');
              apply.setAttribute('aria-label', `${name}: replaces locked ${lost.join(', ')}. Press again to switch`);
              return;
            }
            lockAsk = null;
            if (!tailored.applyProfile(name)) return toast('Couldn’t apply profile · reopen Profiles and retry', '', 'warn');
            tasteTune = null;
            profileRename = '';
            toast(preset ? 'Preset active' : 'Profile active', '', 'tailored');
            redrawProfile(`#${key}-use`);
          };
          const update = hinted(icon(`${key}-update`, `Save your current taste to ${name}`, P.save), sum,
            preset ? 'Save as yours' : on && !edited ? 'Saved' : 'Save changes');
          update.onclick = () => done(tailored.saveProfile(name), 'Saved', `#${preset ? 'taste-profile-o' + own.length : key}-update`);
          const parts = [apply, update];
          if (!preset) {
            const revert = hinted(icon(`${key}-revert`, `Revert ${name} to its previous save`, P.undo, prev ? {} : { 'aria-disabled': 'true' }), sum,
              prev ? 'Undo last save' : 'No earlier save');
            revert.onclick = () => { if (prev) done(tailored.revertProfile(name), 'Reverted to the previous save', `#${key}-revert`); };
            const rename = hinted(icon(`${key}-rename`, `Rename ${name}`, P.pen), sum, 'Rename');
            rename.onclick = () => { profileRename = name; redrawProfile('#taste-profile-rename'); };
            const remove = hinted(icon(`${key}-remove`, `Remove ${name}`, P.close), sum, findPreset(name) ? 'Remove copy' : 'Remove');
            remove.onclick = () => {
              if (!remove.dataset.confirm) {
                remove.dataset.confirm = 'true';
                remove.replaceChildren('Sure?');
                remove.setAttribute('aria-label', `Confirm removal of ${name}`);
                return;
              }
              done(tailored.editProfile(name), 'Profile removed');
            };
            parts.push(revert, rename, remove);
          }
          return el('div', { class: `profile-row${on ? ' on' : ''}` }, ...parts);
        };
        // rename in place: Enter keeps it, Esc or × leaves it as it was
        const renameRow = (name) => {
          const input = el('input', { class: 'tin', type: 'text', id: 'taste-profile-rename', 'aria-label': `New name for ${name}`, maxlength: '32', autocomplete: 'off' });
          input.value = name;
          input.onfocus = () => { tasteInput = input; };
          input.onblur = () => { if (tasteInput === input) tasteInput = null; };
          const ok = el('button', { type: 'submit', class: 'tbtn profile-icon', 'aria-label': 'Keep the new name' }, svg(P.check));
          const cancel = el('button', { type: 'button', class: 'tbtn profile-icon', 'aria-label': 'Cancel renaming' }, svg(P.close));
          cancel.onclick = () => { profileRename = ''; redrawProfile(); };
          const form = el('form', { class: 'profile-row profile-form prename' }, input, ok, cancel);
          form.onsubmit = (e) => {
            e.preventDefault();
            const to = profileName(input.value);
            if (!to || to === name) { profileRename = ''; return redrawProfile(); }
            const error = tailored.editProfile(name, to);
            if (!error) profileRename = '';
            done(error, 'Profile renamed');
          };
          return form;
        };
        // Branch your taste: the proposed direction, shown before you try it
        // (see tailored.branchPreview); one press tries it, the same button
        // then returns to your original taste.
        const br = tailored.branchPreview();
        const branchCard = br ? (() => {
          const sameBranch = branchOn && br.name === branchOn.name && br.tags.join('|') === branchOn.tags.join('|');
          const tryBtn = el('button', { type: 'button', class: 'tbtn bgo', id: 'taste-branch-try', 'aria-pressed': String(!!sameBranch) },
            ...(sameBranch ? [svg(P.undo), 'Return to original taste'] : [svg(P.stars), 'Try this branch']));
          tryBtn.onclick = () => {
            if (sameBranch) {
              if (!tailored.leaveBranch()) return toast('Couldn’t return · reopen Profiles and retry', '', 'warn');
              toast('Back to your original taste', '', 'tailored');
            } else {
              const r = tailored.applyBranch();
              if (!r) return toast('Couldn’t start the branch · reopen Profiles and retry', '', 'warn');
              // the profile view folds away; the status line under it says the branch is on
              tasteTab = 'steer';
            }
            tasteTune = null;
            profileRename = '';
            redrawProfile(tasteTab === 'profiles' ? '#taste-branch-try' : '[data-tab=steer]');
          };
          const other = el('button', { type: 'button', class: 'tbtn', id: 'taste-branch-other' }, svg('<path d="M12 21V4m-3 3 3-3 3 3M12 16 4 8m0 4V8h4m4 8 8-8m-4 0h4v4"/>'), 'Suggest other');
          other.onclick = () => { tailored.branchPreview(true); redrawProfile('#taste-branch-other'); };
          const keep = el('button', { type: 'button', class: 'tbtn', id: 'taste-branch-save' }, svg(P.save), 'Save as Taste profile');
          keep.onclick = () => { const r = tailored.saveBranch(); done(r.error, `Saved as “${r.name}”`, '#taste-branch-save'); };
          const searches = el('details', { class: 'bsearch' }, el('summary', {}, 'Discovery searches'),
            el('ul', {}, ...br.searches.map((q) => el('li', {}, q))));
          return el('section', { class: `branch${branchOn ? ' on' : ''}`, 'aria-label': `Branch your taste: ${br.name}${branchOn ? ', on' : ''}` },
            el('div', { class: 'bname' }, tbadge(), el('b', {}, br.name), ...(sameBranch ? [el('span', { class: 'bon' }, 'On')] : [])),
            el('div', { class: 'bline' }, br.line),
            el('div', { class: 'btags' }, br.tags.slice(0, 3).join(' · ')),
            searches,
            el('div', { class: 'bact' }, tryBtn, other, ...(tailored.branchExhausted && tailored.replayItem ? [tbtn(P.repeat, 'Replay this list', 'Allow the least recently viewed match', () => {
              const item = tailored.replayItem;
              if (!item?.handle) return;
              tailored.replayAllowed = true;
              tailored.replayQueue = new Set([item.rec.id]);
              const state = getState();
              if (state) forget(state, item.rec.id);
              repeats.newFeed();
              navigate(viewerUrl(item.handle, item.rec.id, 'tailored'));
              toast('Replaying your list', '', 'repeat');
            })] : []), keep));
        })() : null;
        const list = el('div', { class: 'profile-list' },
          el('div', { class: 'pgrp' }, 'Your profiles', el('i', {}, `${own.length}/${TASTE_PROFILE_LIMIT}`)),
          ...(own.length ? own.map((p, i) => (profileRename === p.name ? renameRow(p.name) : row(p, `taste-profile-o${i}`, null))) : [el('div', { class: 'tnone' }, 'Save your interests and filters above to reuse them.')]),
          el('div', { class: 'pgrp' }, 'Branch your taste', betaTag()),
          ...(branchCard ? [branchCard] : []),
        );
        const name = el('input', { class: 'tin', type: 'text', id: 'taste-profile-name', placeholder: 'Profile name',
          'aria-label': 'Save current taste as', maxlength: '32', autocomplete: 'off' });
        name.onfocus = () => { tasteInput = name; };
        name.onblur = () => { if (tasteInput === name) tasteInput = null; };
        const save = el('button', { class: 'tbtn', type: 'submit' }, svg(P.save), 'Save');
        const form = el('form', { class: 'profile-form' }, name, save);
        const updateLabel = () => {
          const entry = profileName(name.value);
          save.disabled = !entry;
          save.lastChild.textContent = own.some((item) => item.name.toLowerCase() === entry.toLowerCase()) ? 'Update' : 'Save';
        };
        name.oninput = updateLabel;
        updateLabel();
        form.onsubmit = (e) => {
          e.preventDefault();
          const entry = profileName(name.value);
          if (entry) done(tailored.saveProfile(entry), 'Saved', '#taste-profile-name');
        };
        profilePanel.append(form, list);
        tastePop.replaceChildren(...header, profilePanel);
        return;
      }
      tastePop.replaceChildren(
        ...header,
        ...(branchOn ? [branchBar()] : []),
        el('div', { class: 'tnone' }, 'Ranking stays on this device. Tags and strong preferences can trigger searches on your X account.'),
        ...range('Your taste or surprises', ['Your taste', 'Surprises'], pr.explore, [0, 0.25, 0.5, 0.75, 1],
          (v) => (v === 0 ? 'Only your list · clips your tags found, none from {X}’s algorithm' : `${['Close to your taste', 'Mostly your taste', 'Some surprises', 'More surprises', 'Lots of surprises'][Math.round(v * 4)]} · 1 in ${exploreOpts(v).exploreEvery} from {X}’s own algorithm`), (v) => tailored.setPref('explore', v)),
        steeringOptions,
        el('div', { id: 'taste-steering-options', ...(steeringOptionsOpen ? {} : { hidden: '' }) },
          el('div', { class: 'tdisc' }, disc, el('span', { class: 'tnone', id: 'more-discovery-hint' }, settings.skipRepeats ? 'Moves previously viewed clips later in supported feeds.' : 'Filters duplicate posts and videos from the queue.')),
          el('div', { class: 'tdisc' }, learn, el('span', { class: 'tnone', id: 'reply-text-hint' }, settings.learnReplies ? 'Your posted replies can help identify topics.' : 'Tailored ignores the text of your replies.'))),
        el('div', { class: 'grp' }, 'More of', ...(top.length ? [el('i', {}, morePop ? '− / +, scroll or drag' : 'select to adjust')] : [])),
        more,
        el('div', { class: 'grp' }, 'X search queue', el('i', {}, `last ${days} days`)),
        queries.length ? searches : el('div', { class: 'tnone' }, 'Nothing right now'),
        go,
        ...(suggestions.length ? (settings.suggest
          ? [el('div', { class: 'grp' }, 'From this video', xBtn('Close From this video', () => { settings.suggest = false; saveSettings(); })),
            el('div', { class: 'tnone thint' }, 'Tag keeps it in More of · Search adds it to the search query'), ...suggestionRows]
          : [reopen]) : []),
        foot,
      );
      placePop(more, morePop);
    }
    // Algorithm manager cog: Reset saved preferences (press twice)
    function renderTasteSettings() {
      const target = tasteSettings;
      const reset = el('button', { type: 'button', class: 'menurow', id: 'taste-wipe' },
        svg(P.tailored), el('span', { class: 'mt' }, Date.now() < tasteClearUntil ? 'Confirm reset including locked tags' : 'Reset saved preferences'));
      reset.onclick = () => {
        if (Date.now() >= tasteClearUntil) {
          tasteClearUntil = Date.now() + 4000;
          clearTimeout(tasteClearTimer);
          tasteClearTimer = setTimeout(() => {
            const label = target.querySelector('#taste-wipe .mt');
            if (label && Date.now() >= tasteClearUntil) label.textContent = 'Reset saved preferences';
          }, 4050);
        } else {
          tasteClearUntil = 0;
          const cleared = tailored.clear();
          if (cleared) {
            notice.hidden = true;
            toast('Taste profile reset', '', 'tailored');
          } else showNotice('Reset incomplete · check site storage and try again');
        }
        renderTasteSettings();
        target.querySelector('#taste-wipe')?.focus({ preventScroll: true });
      };
      target.replaceChildren(
        el('div', { class: 'panel-title' }, 'Saved preferences', dismissMenu()),
        el('div', { class: 'tnone' }, 'Clears learned preferences, tags and filters, including locked tags. Saved profiles stay.'),
        reset);
      placeMenus();
    }
    // UI Look: Look and Accent color pick in a small window beside their row.
    let flyFor = null; // { kind, row }
    function flyoutRows(kind) {
      if (kind === 'look') {
        return LOOKS.map(([k, label, hint]) => choiceRow(label, settings.look === k, () => {
          settings.look = k; saveSettings(); syncLook(); syncPanel(); openFlyout('look', flyFor?.row, true);
        }, hint));
      }
      return Object.entries(TOKENS.tastePalettes).map(([id, [label]]) => {
        const row = choiceRow(label, id === settings.tastePalette, () => {
          settings.tastePalette = id;
          saveSettings();
          syncTheme();
          syncPanel();
          for (const option of flyout.querySelectorAll('[data-palette]')) option.setAttribute('aria-checked', String(option.dataset.palette === id));
        });
        row.dataset.palette = id;
        const swatch = el('span', { class: 'palette-swatch', 'aria-hidden': 'true' });
        paintPalette(swatch, id);
        row.insertBefore(swatch, row.lastChild);
        return row;
      });
    }
    function openFlyout(kind, row, keep) {
      if (!keep && flyFor?.kind === kind) return closeFlyout(true);
      closeFlyout(false);
      if (!row) return;
      flyFor = { kind, row };
      row.setAttribute('aria-expanded', 'true');
      flyout.setAttribute('aria-label', kind === 'look' ? 'Look' : 'Accent color');
      flyout.replaceChildren(...flyoutRows(kind));
      flyout.hidden = false;
      placeFlyout();
      if (!keep) {
        const selected = flyout.querySelector('[aria-checked="true"]') ?? flyout.querySelector('button');
        selected?.focus({ preventScroll: true });
        if (selected) flyout.scrollTop = selected.offsetTop - (flyout.clientHeight - selected.offsetHeight) / 2;
      }
    }
    function closeFlyout(refocus) {
      if (!flyout || flyout.hidden) { flyFor = null; return; }
      flyout.hidden = true;
      const row = flyFor?.row;
      flyFor = null;
      row?.setAttribute('aria-expanded', 'false');
      if (refocus) row?.focus({ preventScroll: true });
    }
    // beside the settings panel, on the side away from the controls, level with its row
    function placeFlyout() {
      if (!flyout || flyout.hidden || !flyFor) return;
      if (panel.hidden || !flyFor.row.isConnected || flyFor.row.closest('[hidden]')) return closeFlyout(false);
      const p = { left: panel.offsetLeft, right: panel.offsetLeft + panel.offsetWidth };
      const bottom = innerHeight - (settings.seekbar ? 88 : 12);
      flyout.style.maxHeight = Math.min(390, Math.max(140, bottom - 12)) + 'px';
      const rr = shown().getBoundingClientRect();
      const railRight = rr.left + rr.width / 2 > innerWidth / 2;
      const w = flyout.offsetWidth;
      const h = flyout.offsetHeight;
      let left = railRight ? p.left - w - 8 : p.right + 8;
      if (left < 8 || left + w > innerWidth - 8) left = railRight ? p.right + 8 : p.left - w - 8; // no room: the other side
      flyout.style.left = `${clamp(left, 8, Math.max(8, innerWidth - w - 8))}px`;
      flyout.style.top = `${clamp(panel.offsetTop, 12, Math.max(12, bottom - h))}px`;
    }
    function closeTasteSettings(refocus) {
      if (!tasteSettings || tasteSettings.hidden) return;
      tasteSettings.hidden = true;
      tasteClearUntil = 0;
      clearTimeout(tasteClearTimer);
      const button = tastePop.querySelector('#taste-cog');
      button?.setAttribute('aria-expanded', 'false');
      placeMenus();
      if (refocus) button?.focus({ preventScroll: true });
    }
    function closeTopMenu() {
      if (flyout && !flyout.hidden) closeFlyout(true);
      else if (tasteSettings && !tasteSettings.hidden) closeTasteSettings(true);
      else if (profileRename || (!tastePop.hidden && tasteTab === 'profiles')) {
        // Escape cancels renaming before it closes the profile list.
        if (!profileRename) tasteTab = 'steer';
        profileRename = '';
        tasteInput = null;
        renderTaste();
        placeMenus();
        tastePop.querySelector('[aria-selected=true]')?.focus({ preventScroll: true });
      }
      else closeAll(true);
    }
    // A small dot on More / Less flashes once: noted (green) or less (red).
    function noteDot(kind) {
      const b = kind === 'more' ? moreBtn : lessBtn;
      if (!b) return;
      b.classList.remove('noted');
      void b.offsetWidth;
      b.classList.add('noted', 'flash');
      clearTimeout(b.dotTimer);
      b.dotTimer = setTimeout(() => b.classList.remove('noted', 'flash'), 1400);
    }
    let lastBox = null;
    let tasteShown = false; // the onboarding tour shows Algorithm manager in any feed, for its step
    let revealed = false; // the onboarding tour shows folded or hidden controls for a while; saved layout is untouched
    let sleepTimer; // the dim time goes out 5 s into a rest
    function syncCollapsed() {
      if (!rail) return;
      const viewer = inViewer();
      const collapsed = settings.collapsed && !revealed;
      const tucked = settings.tucked && !revealed;
      rail.hidden = !viewer;
      rail.classList.toggle('folded', collapsed);
      rail.classList.toggle('tucked', tucked);
      pill.hidden = !viewer;
      pill.classList.toggle('tucked', tucked);
      // hidden controls leave only the time (click: the folded strip) and power
      tuckBtn.hidden = tucked;
      pillTime.hidden = !tucked;
      seekBar.hidden = !viewer || settings.off || !settings.seekbar;
      seekR.hidden = seekRR.hidden = seekBar.hidden;
      wrap.classList.toggle('strip', !seekBar.hidden);
      if (seekBar.hidden && endsGroup.parentNode !== rail) rail.insertBefore(endsGroup, playBtn);
      if (!seekBar.hidden && endsGroup.parentNode !== seekRR) seekRR.prepend(endsGroup);
      placeSeek(true);
      const box = tucked ? 'pill' : collapsed ? 'folded' : 'rail';
      if (box !== lastBox) { lastBox = box; closeAll(false); }
      place();
      requestAnimationFrame(syncFeed);
    }

    // Settings menu.
    const qualityLabel = (q, playing) =>
      q === 'auto' ? `Auto${playing ? ` (${playing}p)` : ''}` : q === 'best' ? `Best${playing ? ` (${playing}p)` : ''}` : `${q}p`;
    let lastQualityKey = '';
    let resolutionKey = '';
    function syncResolution() {
      if (!settings.resolutionNotice || !live()) { resolutionKey = ''; return; }
      const video = currentVideo();
      const height = Math.min(video?.videoWidth ?? 0, video?.videoHeight ?? 0);
      if (!height || video.readyState < 2) return;
      const key = `${currentTweetId()}|${height}`;
      if (key === resolutionKey) return;
      if (!toastEl.hidden && !toastEl.dataset.resolution && !toastEl.classList.contains('out')) return;
      resolutionKey = key;
      showToast(`${height}p`, 'bars', null, height >= 1440 ? 'uhd' : height >= 1080 ? 'full-hd' : height >= 720 ? 'hd' : 'sd');
    }
    function syncQuality() {
      if (!panel || panel.hidden) return;
      const effective = rescued(currentVideo()) ? 'auto' : settings.quality;
      const { heights, playing, live } = qualityInfo();
      const key = `${effective}|${heights?.join(',') ?? ''}|${playing}|${live}|${view}`;
      if (key === lastQualityKey) return;
      lastQualityKey = key;
      qualityValue.textContent = qualityLabel(effective, playing);
      if (view !== 'quality') return;
      const items = [['auto', qualityLabel('auto', effective === 'auto' ? playing : 0)], ['best', heights ? `Best (${heights[0]}p)` : 'Best']];
      for (const h of heights ?? []) items.push([String(h), `${h}p`]);
      // keep a saved size listed even if this video lacks it
      if (/^\d+$/.test(effective) && !heights?.includes(Number(effective))) items.push([effective, `${effective}p`]);
      fillList(items.map(([value, label]) => choiceRow(label, value === effective, () => pickQuality(value))));
      let note = live ? '' : 'From the next video.';
      if (/^\d+$/.test(effective) && heights && !heights.includes(Number(effective))) note = `No ${effective}p here; the next size down plays. ${note}`;
      setNote(note);
      placeMenus();
    }
    function pickQuality(value) {
      qualityRescue = null;
      settings.quality = value;
      saveSettings();
      const live = applyQuality(currentVideo());
      lastQualityKey = '';
      syncQuality();
      if (!live) toast(`${value === 'auto' ? 'Auto' : value === 'best' ? 'Best' : value + 'p'} from the next video`, '', 'bars');
    }
    function setNote(text) {
      subNote.textContent = text.trim();
      subNote.hidden = !subNote.textContent;
    }
    function syncLook() {
      if (!wrap) return;
      wrap.style.setProperty('--ts', String(uiScale() * TEXT_BASE));
      wrap.style.setProperty('--cs', String(uiScale() * SIZE_BASE)); // controls scale too (place() fits short windows)
      wrap.style.setProperty('--reading', String(clamp(settings.size, 1, 1.3)));
      if (rail) place();
      wrap.classList.toggle('notips', !settings.tips);
      wrap.dataset.look = settings.look;
      syncTheme();
    }
    function syncGlassOpacity() {
      glassOpacityInput.value = String(settings.glassOpacity);
      glassOpacityInput.style.setProperty('--opacity-fill', `${(settings.glassOpacity - 25) / 75 * 100}%`);
      glassOpacityOutput.value = `${settings.glassOpacity}%`;
    }
    function syncSpeed() {
      if (!spdBtn) return;
      const t = `${settings.speed}×`;
      if (spdBtn.textContent !== t) spdBtn.textContent = t;
      spdBtn.setAttribute('aria-label', `Speed ${settings.speed === 1 ? 'normal' : t}, change`);
      spdBtn.classList.toggle('on', settings.speed !== 1);
    }
    const clickOptions = { default: 'Show controller', native: 'X’s controls', quick: 'Quick reactions' };
    function syncPanel() {
      syncSpeed();
      if (!panel) return;
      speedValue.textContent = settings.speed === 1 ? 'Normal' : `${settings.speed}×`;
      lookValue.textContent = LOOKS.find(([k]) => k === settings.look)[1];
      gradientValue.textContent = TOKENS.tastePalettes[settings.tastePalette]?.[0] ?? '';
      uiValue.textContent = `${lookValue.textContent} · ${Math.round(settings.size * 100)}%`;
      const tap = settings.xOverlay ? 'native' : settings.quickReactions ? 'quick' : 'default';
      clickMode.textContent = clickOptions[tap];
      if (view === 'tap') {
        fillList(Object.entries(clickOptions).map(([mode, label]) => choiceRow(label, tap === mode, () => {
          setVideoClick(mode);
          showView('main');
          clickMode.closest('button').focus();
        })));
        setNote('Quick reactions depend on your feed. Algorithmic shows Like, Bookmark and Repost. Tailored shows Like and two preference controls.');
      }
      startRow.setAttribute('aria-checked', String(settings.showVideoEntry));
      resolutionRow.setAttribute('aria-checked', String(settings.resolutionNotice));
      skipRow.setAttribute('aria-checked', String(settings.skipRepeats));
      skipRow.hidden = feedNow() === 'tailored'; // Tailored: More discovery in Algorithm manager
      barRow.setAttribute('aria-checked', String(settings.seekbar));
      capRow.setAttribute('aria-checked', String(settings.capOn));
      brightRow.setAttribute('aria-checked', String(settings.capBright));
      tipsRow.setAttribute('aria-checked', String(settings.tips));
      guideRow.setAttribute('aria-checked', String(settings.guide));
      dlRow.setAttribute('aria-checked', String(!!settings.download));
      themeRow.setAttribute('aria-checked', String(settings.theme === 'light'));
      themeRow.hidden = glassOpacityRow.hidden = settings.look === 'minimal';
      syncGlassOpacity();
      const i = TEXT_SCALES.indexOf(settings.size);
      sizeMinus.disabled = i <= 0;
      sizePlus.disabled = i >= TEXT_SCALES.length - 1;
      sizeLabel.textContent = `${Math.round(settings.size * 100)}%`;
      syncFollow();
      if (view === 'speed') {
        fillList(SPEEDS.map((v) => choiceRow(v === 1 ? 'Normal' : `${v}×`, v === settings.speed, () => setSpeed(v))));
        setNote('');
      }
      lastQualityKey = '';
      syncQuality();
    }
    // Replace rows, keeping focus on the checked one.
    function fillList(rows) {
      const hadFocus = subList.contains(root.activeElement);
      subList.replaceChildren(...rows);
      if (hadFocus) subList.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    }
    function choiceRow(label, checked, onPick, hint) {
      const b = el('button', { type: 'button', class: 'choice', role: 'menuitemradio', 'aria-checked': String(checked) }, el('span', {}, label), ...(hint ? [el('span', { class: 'hint' }, hint)] : []), svg(P.check));
      b.onclick = onPick;
      return b;
    }
    let view = 'main';
    function showView(next) {
      view = next;
      mainView.hidden = next !== 'main';
      subView.hidden = next === 'main';
      closeFlyout(false);
      subTitle.textContent = { speed: 'Playback speed', quality: 'Video quality', ui: 'Appearance', tap: 'Tap video' }[next] ?? '';
      resolutionRow.hidden = next !== 'quality';
      panel.scrollTop = 0;
      subList.hidden = next === 'ui';
      uiList.hidden = next !== 'ui';
      if (subList.hidden) { setNote(''); subList.replaceChildren(); }
      syncPanel();
      (panel.querySelector(next === 'main' ? '.menurow' : next === 'ui' ? '#ui-look .menurow' : '.choice:is([aria-checked="true"], [aria-pressed="true"])') ?? panel.querySelector('button'))?.focus({ preventScroll: true });
      placeMenus();
    }
    // The seek buttons sit just left of the bar's start time, centred on it; where
    // the window is too narrow for that they rise above the bar's left end.
    let seekKey = '';
    // The video column: the window, less a comments drawer beside or over the
    // feed (ours over the classic viewer, X's own in the rebuilt one: a tall box
    // next to the feed whose left edge is right of the feed's centre).
    function videoColumn() {
      const feed = inViewer() ? feedEl() : null;
      if (!feed) return { left: 0, right: innerWidth };
      const f = feed.getBoundingClientRect();
      let left = Math.max(0, f.left);
      let right = Math.min(innerWidth, f.right);
      const mid = (f.left + f.right) / 2;
      let drawer = null;
      const cut = (box) => {
        const r = box?.getBoundingClientRect();
        if (r && r.width && r.height > innerHeight / 2 && r.left > mid && r.left <= right + 1) { right = Math.min(right, r.left); drawer = box; }
      };
      cut(drawerEl());
      const viewer = feed.closest('[data-immersive-viewer]'); // rebuilt client: only inside its viewer
      for (let n = feed, i = 0; viewer && n !== viewer && n?.parentElement && i < 8; n = n.parentElement, i++) {
        for (const sib of n.parentElement.children) if (sib !== n && sib !== host) cut(sib);
      }
      const fd = { left: Math.max(0, f.left), right: Math.min(innerWidth, f.right) };
      return right - left > 200 ? { left, right, drawer, feed: fd } : { left: 0, right: innerWidth, drawer, feed: fd };
    }
    // Only the classic drawer is ours to style. Native panels keep their
    // own geometry, scrolling and inline styles.
    const drawerGap = document.createElement('style');
    function fitDrawer(drawer, seekTop) {
      if (!live() || !drawer || drawer !== drawerEl() || seekTop == null) return drawerGap.remove();
      const gap = Math.max(12, Math.round(innerHeight - seekTop + 8));
      const css = ':root { --xvs-drawer-bottom: ' + gap + 'px; }';
      if (drawerGap.textContent !== css) drawerGap.textContent = css;
      if (!drawerGap.isConnected) document.documentElement.append(drawerGap);
    }
    function placeSeek(force) {
      if (!live() || !seekR || seekR.hidden || seekBar.hidden) { if (seekKey) { seekKey = ''; fitDrawer(null, null); } return; }
      const boxes = [rail, pill].filter((x) => x && !x.hidden).map((x) => x.getBoundingClientRect());
      const { drawer, feed: fd } = videoColumn();
      // the bar stays centred on the video; a drawer opening over it ends above the bar instead
      const col = fd && fd.right - fd.left > 200 ? fd : { left: 0, right: innerWidth };
      const key = `${col.left},${col.right}|${innerWidth}|${innerHeight}|${seekA.textContent.length}|${seekB.textContent.length}|${uiScale()}|${seekR.offsetWidth}|${seekRR.offsetWidth}|${boxes.map((b) => `${b.left},${b.top},${b.bottom}`).join(';')}`;
      if (!force && key === seekKey && drawerGap.isConnected === (!!drawer && drawer === drawerEl())) return;
      seekKey = key;
      // centred on the video
      seekBar.style.left = `${Math.round((col.left + col.right) / 2)}px`;
      seekBar.style.width = `min(calc(300px * var(--cs, 1)), ${Math.max(80, Math.round(col.right - col.left - 260))}px)`;
      const ea = seekA.getBoundingClientRect();
      const eb = seekB.getBoundingClientRect();
      const bar = seekBar.querySelector('.track').getBoundingClientRect();
      const wl = seekR.offsetWidth, wr = seekRR.offsetWidth;
      const h = Math.max(seekR.offsetHeight, seekRR.offsetHeight);
      let l = ea.left - 8 - wl; // left group: 8 px left of the start time, centred on it
      let r = eb.right + 8; // right group: 8 px right of the end time
      let top = ea.top + ea.height / 2 - h / 2;
      const hits = (x, w) => (b) => x < b.right && x + w > b.left && top < b.bottom && top + h > b.top;
      const up = innerWidth <= 600 || l < col.left + 8 || r + wr > col.right - 8 || boxes.some(hits(l, wl)) || boxes.some(hits(r, wr)); // never under the controls or off screen
      if (up) {
        l = Math.max(bar.left, col.left + 8);
        r = Math.min(bar.right, col.right - 8) - wr;
        if (r < l + wl + 8) { l = col.left + 8; r = col.right - 8 - wr; }
        top = bar.top - h - 22;
        if (r < l + wl + 4) {
          l = 6;
          r = innerWidth - wr - 6;
        }
        for (const box of boxes) {
          if (hits(l, wl)(box) || hits(r, wr)(box)) top = Math.max(6, box.top - h - 6);
        }
      } // above the bar's two ends, clear of the hover time and the knob
      top = clamp(top, 6, innerHeight - h - 6);
      for (const [g, x, w] of [[seekR, l, wl], [seekRR, r, wr]]) {
        g.classList.toggle('up', up);
        g.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, Math.round(x)))}px`;
        g.style.top = `${Math.round(top)}px`;
      }
      fitDrawer(drawer, Math.min(seekBar.getBoundingClientRect().top, Math.round(top)));
    }
    // Layout runs on the viewer tick. Between ticks only paint the playhead
    // of a playing clip, without searching the feed or measuring overlays.
    let frame = 0;
    let frameVideo;
    function advance() {
      frame = 0;
      if (!frameVideo?.isConnected || frameVideo.paused || frameVideo.ended || document.hidden || seekBar.hidden || !live()) {
        frameVideo = null;
        return;
      }
      paintHead(frameVideo);
      frame = requestAnimationFrame(advance);
    }
    function paintHead(v) {
      const p = v && v.duration > 0 && Number.isFinite(v.duration) ? v.currentTime / v.duration : 0;
      fillEl.style.width = knobEl.style.left = (p * 100) + '%';
    }
    function syncProgress() {
      if (!seekBar) return;
      const v = currentVideo();
      const d = v?.duration;
      const ok = v && isFinite(d) && d > 0;
      const t = ok ? v.currentTime : 0;
      const cur = ok ? fmt(t) : '0:00';
      const dur = ok ? fmt(d) : '0:00';
      for (const [a, b] of [[curEl, durEl], [pillCur, pillDur], [seekA, seekB]]) {
        if (a.textContent !== cur) a.textContent = cur;
        if (b.textContent !== dur) b.textContent = dur;
        if (a !== seekA) a.parentElement.classList.toggle('hrs', dur.length > 5); // 1:06:53 sets a smaller size
      }
      if (seekBar.hidden) return;
      placeSeek();
      paintHead(v);
      frameVideo = v && !v.paused && !v.ended && live() ? v : null;
      if (!frame && frameVideo) frame = requestAnimationFrame(advance);
      let buf = 0;
      if (ok) for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= t) buf = Math.max(buf, v.buffered.end(i));
      bufEl.style.width = `${ok ? (buf / d) * 100 : 0}%`;
      const now = String(Math.round(t));
      const max = String(ok ? Math.round(d) : 0);
      const label = ok ? `${cur} of ${dur}` : 'No video';
      if (seekBar.getAttribute('aria-valuenow') !== now) seekBar.setAttribute('aria-valuenow', now);
      if (seekBar.getAttribute('aria-valuemax') !== max) seekBar.setAttribute('aria-valuemax', max);
      if (seekBar.getAttribute('aria-valuetext') !== label) seekBar.setAttribute('aria-valuetext', label);
    }

    // Menus open beside the controls, level with their button.
    // The controller's band: rail (or folded bar / parked pill) plus the hide/power pill,
    // at least 320 px tall so a folded rail still leaves menus room, kept on screen.
    function placeHelp(rr) {
      const right = rr.left + rr.width / 2 > innerWidth / 2;
      const x = right ? rr.left - help.offsetWidth - 12 : rr.right + 12;
      help.style.left = clamp(x, 8, innerWidth - help.offsetWidth - 8) + 'px';
      help.style.top = Math.max(8, (innerHeight - help.offsetHeight) / 2) + 'px';
    }
    function band() {
      const r = shown().getBoundingClientRect();
      let top = r.top;
      let bottom = r.bottom;
      if (shown() !== pill && pill && !pill.hidden && pill.offsetHeight) bottom = Math.max(bottom, pill.getBoundingClientRect().bottom);
      const min = Math.min(innerHeight - 16, 320);
      if (bottom - top < min) { const mid = (top + bottom) / 2; top = mid - min / 2; bottom = mid + min / 2; }
      if (bottom - top > innerHeight - 16) return { top: 8, bottom: innerHeight - 8 }; // a rail taller than the window: the window is the band
      const shift = Math.max(0, 8 - top) - Math.max(0, bottom - (innerHeight - 8));
      return { top: top + shift, bottom: bottom + shift };
    }
    function placeRecovery() {
      const {left, right} = videoColumn();
      const rail = shown().getBoundingClientRect();
      const mid = (left + right) / 2;
      const start = rail.right < mid ? Math.max(left, rail.right) : left;
      const end = rail.left > mid ? Math.min(right, rail.left) : right;
      retryPanel.style.maxWidth = Math.max(140, end - start - 16) + 'px';
      retryPanel.style.setProperty('--retry-x', Math.round((start + end) / 2) + 'px');
    }
    function placeMenus() {
      if (retryPanel && !retryPanel.hidden) placeRecovery();
      const settingsOpen = !!tasteSettings && !tasteSettings.hidden && !tastePop.hidden;
      const viewportWidth = document.documentElement.clientWidth || innerWidth;
      let paired = false;
      if (settingsOpen) {
        const railRect = shown().getBoundingClientRect();
        const inward = railRect.left + railRect.width / 2 > viewportWidth / 2 ? railRect.left : viewportWidth - railRect.right;
        paired = inward < tastePop.offsetWidth + tasteSettings.offsetWidth + 28;
      }
      tastePop?.toggleAttribute('data-paired', paired);
      tasteSettings?.toggleAttribute('data-paired', paired);
      // Every menu opens beside the controls, inside their band (top of the rail to the
      // bottom of the hide/power pill): never above or below the controller.
      const bd = band();
      for (const [pop, button] of menus()) {
        if (!pop || pop.hidden) continue;
        const rr = shown().getBoundingClientRect();
        const half = pop === tastePop && paired;
        const keep = pop.scrollTop; // measuring drops max-height for a moment, which resets the scroll
        let room = half ? (bd.bottom - bd.top - 8) / 2 : bd.bottom - bd.top;
        if (pop === help) { placeHelp(rr); continue; }
        // A menu only a little taller than the band grows past it (up to the window)
        // rather than scrolling a few pixels; a much taller one scrolls inside the band.
        let lo = bd.top;
        let hi = half ? bd.top + room : bd.bottom;
        if (!half) {
          pop.style.maxHeight = '';
          const need = pop.offsetHeight;
          if (need > room && (pop === panel || need <= room + 56)) {
            room = Math.min(need, innerHeight - 16);
            const mid = (bd.top + bd.bottom) / 2;
            lo = clamp(mid - room / 2, 8, innerHeight - 8 - room);
            hi = lo + room;
          }
        }
        pop.style.maxHeight = `${room}px`;
        pop.scrollTop = keep;
        const right = rr.left + rr.width / 2 > innerWidth / 2;
        const left = right ? rr.left - pop.offsetWidth - 10 : rr.right + 10;
        const width = pop === tastePop ? viewportWidth : innerWidth;
        pop.style.left = `${clamp(left, 8, Math.max(8, width - pop.offsetWidth - 8))}px`;
        const b = (button ?? shown()).getBoundingClientRect();
        const h = Math.min(pop.offsetHeight, room);
        pop.style.top = `${clamp(b.top + b.height / 2 - h / 2, lo, Math.max(lo, hi - h))}px`;
      }
      if (settingsOpen) {
        const left = tastePop.offsetLeft;
        const top = tastePop.offsetTop;
        const w = tasteSettings.offsetWidth;
        const railRect = shown().getBoundingClientRect();
        const railOnRight = railRect.left + railRect.width / 2 > viewportWidth / 2;
        const side = railOnRight ? left - w - 8 : left + tastePop.offsetWidth + 8;
        tasteSettings.style.left = `${clamp(paired ? left : side, 8, Math.max(8, viewportWidth - w - 8))}px`;
        const room = paired ? (bd.bottom - bd.top - 8) / 2 : innerHeight - top - 8;
        tasteSettings.style.maxHeight = `${room}px`;
        tasteSettings.style.top = `${paired ? bd.top + room + 8 : top}px`;
      }
      placeFlyout();
    }
    function dismissMenu() {
      const button = el('button', { type: 'button', class: 'ib dismiss', 'aria-label': 'Close' }, svg(P.close));
      button.onclick = () => {
        if (tasteSettings.contains(button)) closeTasteSettings(true);
        else closeAll(true);
      };
      return button;
    }
    function openMenu(pop, button) {
      hideToast();
      ui.endIntro();
      syncGuide();
      closeAll(false);
      pop.hidden = false;
      pop.scrollTop = 0;
      if (pop === help) obAgain.setAttribute('aria-checked', String(!onboard.record().feedChosen));
      if (pop === panel) { view = 'main'; mainView.hidden = false; subView.hidden = true; syncPanel(); }
      button?.setAttribute('aria-expanded', 'true');
      placeMenus();
      (pop.classList.contains('tastebox') ? pop : pop.querySelector('.menurow:not([hidden]), [role="slider"]') ?? pop)?.focus({ preventScroll: true }); // Taste: keys keep driving the video
    }
    function closeAll(refocus) {
      closeFlyout(false);
      closeTasteSettings(false);
      for (const [pop, button] of menus()) {
        if (!pop || pop.hidden) continue;
        pop.hidden = true;
        if (pop === tastePop) {
          clearWheelTaste(); tasteTune = null;
          tasteInput = null; tasteClearUntil = 0; profileRename = '';
        }
        button?.setAttribute('aria-expanded', 'false');
        if (refocus) button?.focus({ preventScroll: true });
      }
    }
    // While help is open, mark each control the wheel works on, with a
    // moving wheel and what it does, placed on the open side of the controls.
    // Also shown for a few seconds each time scroll mode opens ("Wheel guide on start").
    // On start it is a tour: one control at a time, the controls kept awake
    // until it ends, then both fade together.
    const STEP = 1700;
    let guideKey = '';
    let guideFrame = 0;
    let introUntil = 0;
    let introTimer;
    const touring = () => performance.now() < introUntil;
    function introGuide(force) {
      if (reducedMotion() || matchMedia('(pointer: coarse), (max-width: 600px)').matches || !(settings.guide || force) || !live()) return; // force: Help's "Show wheel guide", even with the automatic one off
      const n = settings.tucked ? 1 : 4;
      introUntil = performance.now() + n * STEP;
      if (!guideFrame) {
        const drawGuide = () => {
          syncGuide();
          guideFrame = performance.now() < introUntil + 360 && live() ? requestAnimationFrame(drawGuide) : 0;
        };
        guideFrame = requestAnimationFrame(drawGuide);
      }
      guideKey = '';
      clearTimeout(introTimer);
      introTimer = setTimeout(() => ui.setIdle(true), n * STEP);
    }
    function syncGuide() {
      if (!guide) return;
      const now = performance.now();
      const tour = introUntil > 0 && help.hidden && now < introUntil + 350;
      const on = tour && !ui.anyOpen() && !reducedMotion() && live() && !onboard.blocking(); // Help explains the wheel in words; the rings are only the start tour
      if (!on) { if (!guide.hidden) { guide.hidden = true; guideKey = ''; } return; }
      guide.classList.toggle('tour', tour);
      guide.classList.toggle('ending', tour && now >= introUntil);
      const targets = settings.tucked
        ? [[pillTime, 'Seek', `↑ +${stepLabel(settings.seekStep)}`, `↓ −${stepLabel(settings.seekStep)}`]]
        : [[playBtn, 'Speed', '↑ faster', '↓ slower'], [rail.querySelector('.time'), 'Seek', `↑ +${stepLabel(settings.seekStep)}`, `↓ −${stepLabel(settings.seekStep)}`], [volBtn, 'Volume', '↑ louder', '↓ quieter']];
      const shown = targets.filter(([t]) => t && t.offsetWidth);
      const rects = shown.map(([t]) => t.getBoundingClientRect());
      const key = tour + rects.map((b) => `${Math.round(b.left)},${Math.round(b.top)}`).join('|');
      guide.hidden = false;
      if (key === guideKey) return;
      guideKey = key;
      const start = introUntil - shown.length * STEP; // keeps the tour's clock if the rail moves
      // all at once (help): labels keep one label height apart, so close controls never overlap
      const gap = tour ? 0 : 30 * uiScale() * SIZE_BASE;
      let lastY = -Infinity;
      const ys = rects.map((b) => (lastY = Math.max(b.top + b.height / 2, lastY + gap)));
      guide.replaceChildren(...shown.flatMap(([, name, up, dn], i) => {
        const b = rects[i];
        const size = Math.max(b.width, b.height) + 6;
        const round = Math.abs(b.width - b.height) < 4; // a round button gets a circle; the time readout a rounded box
        const rw = round ? size : b.width + 8;
        const rh = round ? size : b.height + 6;
        const ring = el('div', { class: 'gring' });
        Object.assign(ring.style, { left: `${b.left + b.width / 2 - rw / 2}px`, top: `${b.top + b.height / 2 - rh / 2}px`, width: `${rw}px`, height: `${rh}px`, borderRadius: round ? '50%' : `${Math.min(rw, rh) / 2.5}px` });
        const right = b.left + b.width / 2 < innerWidth / 2; // controls on the left: labels go right
        const call = el('div', { class: `gcall ${right ? 'r' : 'l'}` }, svg(P.wheel), el('b', {}, `Scroll ${name}`), el('span', { class: 'up' }, up), el('span', { class: 'dn' }, dn));
        call.style.setProperty('--gx', right ? '-10px' : '10px');
        const d = tour ? `${start + i * STEP - performance.now()}ms` : `${i * 150}ms`;
        for (const x of [ring, call]) { x.style.setProperty('--d', d); x.style.setProperty('--step', `${STEP}ms`); }
        call.style.top = `${ys[i]}px`;
        call.style.translate = '0 -50%';
        if (right) call.style.left = `${b.left + b.width / 2 + size / 2 + 12}px`;
        else call.style.right = `${innerWidth - (b.left + b.width / 2 - size / 2 - 12)}px`;
        return [ring, call];
      }));
    }
    function toggleFeedback() {
      if (!feedback.hidden) return closeAll(true);
      if (feedNow() !== 'tailored') return;
      const it = tailored.current();
      if (!it) return toast('Clip details unavailable · reopen the post and try again', '', 'warn');
      const id = currentTweetId();
      feedback.dataset.clip = id;
      const action = (name, run) => {
        const button = el('button', { class: 'menurow', type: 'button' }, name);
        button.onclick = () => {
          closeAll(true);
          if (id === currentTweetId() && feedNow() === 'tailored') run();
        };
        return button;
      };
      const hide = action(it.handle ? 'Hide @' + it.handle : 'Hide creator', () => {
        const creator = tailored.hideCreator();
        if (creator) offerUndo('Creator hidden', () => tailored.unhideCreator(creator));
      });
      feedback.replaceChildren(el('div', { class: 'panel-title' }, 'Tune this clip', dismissMenu()), hide);
      const topics = new Set(tailored.tagWords(it.src).map(w => tailored.cleanTag(w)));
      for (const word of topics) {
        if (!word || tailored.locked.includes(word) || tailored.typed.includes(word) || tailored.lessWords.includes(word) || tailored.lessWords.length >= 20) continue;
        feedback.append(action('Show less of “' + word + '”', () => {
          tailored.addLess(word);
          offerUndo('Showing less of “' + word + '”', () => tailored.removeLess(word));
        }));
        if (feedback.childElementCount >= 6) break;
      }
      feedback.append(action('Manage topic filters', () => {
        tasteTab = 'filter';
        toggle('taste');
      }));
      openMenu(feedback, lessBtn);
    }
    function toggle(name) {
      if (name !== 'help' && settings.tucked) toggleTucked(false);
      if (name === 'panel' && settings.collapsed) toggleCollapsed(false);
      const [pop, button] = { panel: [panel, cogBtn], vol: [volPop, volBtn], help: [help, null], taste: [tastePop, tasteBtn] }[name];
      if (pop.hidden && pop === tastePop) renderTaste();
      if (pop.hidden) openMenu(pop, button);
      else closeAll(true);
    }

    function build() {
      host = el('div', { id: 'x-scroll-mode' });
      root = host.attachShadow({ mode: 'open' });
      root.addEventListener('pointerdown', (e) => {
        if (e.target !== tasteInput) tasteInput = null;
      }, true);
      root.addEventListener('focusin', (e) => {
        if (e.target !== tasteInput) tasteInput = null;
      });
      const style = el('style');
      style.textContent = CSS;
      wrap = el('div', { class: 'root', 'data-theme': 'dark' });
      root.append(style, wrap);
      wrap.addEventListener('click', (e) => {
        const b = e.detail && origin(e) instanceof Element && origin(e).closest('.rail button, .pill button');
        if (b) setTimeout(() => { if (root.activeElement === b) b.blur(); }, 0);
      });
      const hint = el('div', { class: 'hint-bubble', role: 'tooltip', hidden: '' });
      let hintTimer, hintTarget;
      const hintChanges = new MutationObserver(() => {
        if (hintTarget && !hint.hidden) paintHint();
      });
      function hideHint() {
        hintChanges.disconnect();
        clearTimeout(hintTimer);
        hintTarget = null;
        hint.hidden = true;
      }
      function showHint(e) {
        if (!settings.tips || e.pointerType === 'touch' || e.buttons) return;
        const target = e.target.closest('[data-tip], button[aria-label]');
        if (!target || target === hintTarget) return;
        if (!target.dataset.tip && (target.textContent.trim() || !target.querySelector('svg'))) return;
        if (e.type === 'focusin' && !target.matches(':focus-visible')) return;
        hideHint();
        hintTarget = target;
        hintTimer = setTimeout(() => {
          hintChanges.observe(target, { attributes: true, attributeFilter: ['data-tip'] });
          paintHint();
        }, 320);
      }
      function paintHint() {
        const target = hintTarget;
        const tip = target.dataset.tip || target.getAttribute('aria-label');
        if (!target.offsetWidth || !settings.tips || !tip) return hideHint();
        const [text, key] = tip.split(/ {3}/);
        hint.replaceChildren(el('span', {}, text));
        if (key && settings.shortcuts) hint.append(el('kbd', {}, key));
        if (touring()) { ui.endIntro(); syncGuide(); }
        hint.hidden = false;
        const r = target.getBoundingClientRect();
        const railGroup = target.closest('.rail, .pill');
        const group = (railGroup || target.closest('.seekctl, .qpanel, .caphead') || target).getBoundingClientRect();
        const w = hint.offsetWidth, h = hint.offsetHeight;
        const x = railGroup ? (group.left < innerWidth / 2 ? group.right + 8 : group.left - w - 8) : r.left + (r.width - w) / 2;
        const y = railGroup ? r.top + (r.height - h) / 2 : group.top >= h + 16 ? group.top - h - 8 : group.bottom + 8;
        hint.style.left = Math.round(clamp(x, 8, innerWidth - w - 8)) + 'px';
        hint.style.top = Math.round(clamp(y, 8, innerHeight - h - 8)) + 'px';
      }
      function leaveHint(e) {
        // Crossing an SVG path or a nested label is still the same control.
        if (hintTarget?.contains(e.target) && !(e.relatedTarget instanceof Node && hintTarget.contains(e.relatedTarget))) hideHint();
      }
      for (const event of ['focusin', 'pointerover']) wrap.addEventListener(event, showHint);
      for (const event of ['focusout', 'pointerout']) wrap.addEventListener(event, leaveHint);
      for (const event of ['pointerdown', 'scroll']) wrap.addEventListener(event, hideHint, true);
      addEventListener('blur', hideHint);
      addEventListener('keydown', hideHint, true);
      addEventListener('resize', hideHint);

      startBtn = el('button', { type: 'button', class: 'start', id: 'start', 'aria-label': 'Open scroll mode (V)' },
        svg(P.reel), el('span', { class: 'label' }, 'Scroll mode', el('kbd', {}, 'V')));
      startBtn.inert = true;
      startBtn.onclick = (e) => open(e.shiftKey ? 'creator' : settings.feed, startFor?.isConnected ? startFor : undefined);
      addEventListener('scroll', () => { if (startFor) placeStart(); }, { passive: true, capture: true });
      // start button follows the hovered player
      addEventListener('pointerover', (e) => {
        if (inViewer() || startBtn.hidden || !settings.showVideoEntry) return;
        const t = e.target instanceof Element ? e.target : null;
        if (inChat(t)) return hideStart();
        if (t === host) return keepStart();
        const player = hoveredPlayer(t, e.clientX, e.clientY);
        if (player && postFor(player)) showStartOn(player);
        else if (startFor) hideStartSoon();
      }, { passive: true, capture: true });
      addEventListener('pointermove', (e) => {
        if (inViewer() || startBtn.hidden || !settings.showVideoEntry) return;
        const t = e.target instanceof Element ? e.target : null;
        if (!t) return;
        if (inChat(t)) return hideStart();
        if (t === host) return keepStart();
        if (startFor?.isConnected) {
          const r = startFor.getBoundingClientRect();
          if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) return keepStart();
        }
        const player = hoveredPlayer(t, e.clientX, e.clientY);
        if (player && postFor(player)) showStartOn(player);
        else if (startFor && !startHide) hideStartSoon();
      }, { passive: true, capture: true });

      // rail
      rail = el('div', { class: 'rail', role: 'toolbar', 'aria-label': 'Scroll mode controls', 'aria-orientation': 'vertical', hidden: '' });
      const grip = el('span', { class: 'grip', 'aria-hidden': 'true' });

      seg = el('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Feed' });
      seg.addEventListener('keydown', e => {
        const direction = { ArrowUp: -1, ArrowLeft: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
        if (!direction) return;
        const choices = Array.from(seg.querySelectorAll('button'));
        const next = choices[(choices.indexOf(e.target) + direction + choices.length) % choices.length];
        stop(e, () => { next.focus(); next.click(); });
      });
      segThumb = el('span', { class: 'thumb', 'aria-hidden': 'true' });
      seg.append(segThumb);
      for (const [mode, label, tip, icon] of [['related', 'Algorithmic', 'Algorithmic · X’s order', P.related], ['tailored', 'Tailored', 'Tailored · ranked on this device   A', P.chili], ['creator', 'This creator’s videos', 'This creator’s videos   C', P.creator]]) {
        const b = el('button', { type: 'button', role: 'radio', tabindex: '-1', 'data-mode': mode, 'data-tip': tip, 'aria-label': label, 'aria-checked': 'false' }, svg(icon));
        if (mode === 'tailored') b.append(svg(icon, 'g2')); // the taste gradient copy
        b.onclick = () => switchFeed(mode);
        seg.append(b);
      }

      likeBtn = iconButton('like', 'Like on X', 'Like on X   L', P.heart, { class: 'ib act like', 'aria-pressed': 'false' });
      likeBtn.onclick = () => toggleAction('like');
      boostLikeBtn = iconButton('boost', 'Show more like this in Tailored', 'Show more like this', P.plus);
      boostLikeBtn.onclick = () => {
        if (feedNow() === 'tailored') tailored.nudge();
        syncActions();
      };
      markBtn = iconButton('mark', 'Bookmark', 'Bookmark   B', P.mark, { class: 'ib act mark', 'aria-pressed': 'false' });
      markBtn.onclick = () => toggleAction('bookmark');
      rtBtn = iconButton('repost', 'Repost', 'Repost   R', P.repost, { class: 'ib act rt', 'aria-pressed': 'false' });
      rtBtn.onclick = () => toggleAction('repost');
      talkBtn = iconButton('talk', 'Comments', 'Comments   T', P.talk, { class: 'ib act talk', 'aria-pressed': 'false' });
      talkBtn.onclick = () => toggleComments();
      const moreTip = 'Strongly prefer · may search X   +';
      moreBtn = iconButton('more', 'Strongly prefer · may search X for similar videos', moreTip, P.thumbUp, { class: 'ib act more', hidden: '' });
      moreBtn.append(svg(P.thumbUp, 'g2')); // the taste gradient copy
      moreBtn.onclick = () => tailored.more();
      lessBtn = iconButton('less', 'Tune this clip', 'Tune this clip   −', P.thumbDown, { class: 'ib act less', hidden: '' });
      lessBtn.setAttribute('aria-haspopup', 'dialog');
      lessBtn.onclick = toggleFeedback;
      feedback = el('div', { class: 'pop panel feedback', role: 'dialog', 'aria-label': 'Tune this clip', hidden: '' });
      for (const b of [moreBtn, lessBtn]) b.append(el('span', { class: 'dot', 'aria-hidden': 'true' }));
      // Keep private preferences separate from reactions on X.
      tuneGroup = el('div', { class: 'tune', role: 'group', 'aria-label': 'Tailored', hidden: '' }, el('div', { class: 'prefer' }, moreBtn, boostLikeBtn), lessBtn);
      tasteBtn = iconButton('taste', 'Algorithm manager', 'Algorithm manager', P.chili, { class: 'ib act taste', hidden: '', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-controls': 'taste-console' });
      tasteBtn.append(svg(P.chili, 'g2')); // a second copy, masked: the icon wears the taste gradient
      tasteBtn.onclick = () => toggle('taste');

      // At a clip's end: Loop or Auto-scroll, always one of the two;
      // ↑ ↓, the wheel and a drag on the video still move between clips.
      const endRadio = (id, label, tip, icon, which) => {
        const b = el('button', { type: 'button', role: 'radio', id, 'data-tip': tip, 'aria-label': label, 'aria-checked': 'false' }, svg(icon));
        b.onclick = () => setEndAction(which);
        return b;
      };
      loopBtn = endRadio('loop', 'Loop this clip', 'Loop   O', P.loop, 'loop');
      autoBtn = endRadio('auto', 'Auto-scroll to the next clip', 'Auto-scroll   N', P.autonext, 'auto');
      endsGroup = el('div', { class: 'ends', role: 'radiogroup', 'aria-label': 'At the end of a clip' }, loopBtn, autoBtn);
      endsGroup.addEventListener('keydown', (e) => {
        if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault(); e.stopPropagation();
        const to = ['ArrowUp', 'ArrowLeft'].includes(e.key) ? loopBtn : autoBtn;
        to.focus(); to.click();
      });
      for (const [b, on] of [[loopBtn, settings.loop], [autoBtn, !settings.loop]]) { b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; }
      playBtn = iconButton('play', 'Pause', 'Pause   Space', P.pause, { class: 'ib hero' });
      playBtn.onclick = togglePlay;
      wheelSteps(playBtn, speedStep);

      curEl = el('span', {}, '0:00');
      durEl = el('span', {}, '0:00');
      const time = el('button', { type: 'button', class: 'time wtip', 'aria-label': 'Change seek step' }, curEl, durEl);
      const syncStep = () => {
        const step = stepLabel(settings.seekStep);
        if (helpStep) helpStep.textContent = `Skip ${step} per notch`;
        time.dataset.tip = `Wheel ±${step} · click to change`;
        if (pillTime) pillTime.dataset.tip = `Wheel ±${step}`;
        if (!stepBtn) return;
        seekBackBtn.dataset.tip = `Back ${step}`;
        seekBackBtn.setAttribute('aria-label', `Back ${step}`);
        seekFwdBtn.dataset.tip = `Forward ${step}`;
        seekFwdBtn.setAttribute('aria-label', `Forward ${step}`);
        stepBtn.textContent = settings.seekStep >= 60 ? `${settings.seekStep / 60}m` : `${settings.seekStep}s`;
        stepBtn.setAttribute('aria-label', `Seek step ${step}, change`);
      };
      // A wheel on a time readout or the bar seeks one step per notch and pops
      // the running total next to it ("+15 s", "−1 min 30 s").
      let wheelSum = 0;
      let wheelAt = -Infinity;
      const wheelSeek = (e) => {
        if (!takeWheel(e)) return;
        const by = e.deltaY < 0 ? settings.seekStep : -settings.seekStep;
        seekBy(by);
        if (performance.now() - wheelAt > 1200) wheelSum = 0;
        wheelAt = performance.now();
        wheelSum += by;
        const a = Math.abs(wheelSum);
        const t = a >= 60 ? `${Math.floor(a / 60)} min${a % 60 ? ` ${a % 60} s` : ''}` : `${a} s`;
        noteControl(e.currentTarget);
        toast(`${wheelSum < 0 ? '−' : '+'}${t}`, '', 'wheel');
      };
      // the seek step (wheel, ⟲ / ⟳): 2 s → 5 s → 15 s → 1 min → 10 min
      const cycleStep = () => {
        settings.seekStep = SEEK_STEPS[(SEEK_STEPS.indexOf(settings.seekStep) + 1) % SEEK_STEPS.length];
        saveSettings();
        syncStep();
        toast(`Seek step ±${stepLabel(settings.seekStep)}`, '', 'wheel');
      };
      time.onclick = (e) => { e.stopPropagation(); cycleStep(); };
      time.addEventListener('wheel', wheelSeek, { passive: false });

      volBtn = iconButton('vol', 'Volume', 'Volume', P.speaker, { 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': 'volpop' });
      volBtn.onclick = () => toggle('vol');
      cogBtn = iconButton('cog', 'Settings', 'Settings', P.cog, { 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-controls': 'panel' });
      cogBtn.onclick = () => toggle('panel');
      const fold = iconButton('fold', 'Fold the controls', 'Fold', P.minimize, { class: 'ib small' });
      fold.onclick = () => toggleCollapsed(true);
      const unfold = iconButton('unfold', 'Show all the controls', 'Unfold', P.expand, { class: 'ib small' });
      unfold.onclick = () => toggleCollapsed(false);

      const sep = () => el('span', { class: 'sep', 'aria-hidden': 'true' });
      // Taste tunes the whole Tailored feed: it sits with the feed switch, not with the clip's actions
      const clipActions = [tuneGroup, likeBtn, markBtn, rtBtn, talkBtn];
      const downloadBtn = iconButton('download', 'Download', 'Download', P.download);
      const tipDownload = () => {
        const tip = downloadTip(currentVideo(), currentTweetId() || location.pathname.match(statusPath)?.[2]);
        if (downloadBtn.dataset.tip !== tip) downloadBtn.dataset.tip = tip;
      };
      downloadBtn.addEventListener('pointerenter', tipDownload);
      downloadBtn.addEventListener('focus', tipDownload);
      if (nativeDownloads) {
        bindDownload(downloadBtn, false);
        bindDownload(moreBtn, true);
      } else {
        // The player may advance between pointer down and click.
        let pressedClip;
        downloadBtn.onpointerdown = e => {
          if (e.isTrusted && e.isPrimary && e.button === 0) pressedClip = downloadClip(false, true) ?? null;
        };
        downloadBtn.onpointercancel = () => { pressedClip = undefined; };
        downloadBtn.onclick = e => {
          const clip = pressedClip;
          pressedClip = undefined;
          if (!e.isTrusted) return;
          if (!e.detail || clip === undefined) downloadInUserscript(e);
          else if (clip) bufferUserscriptDownload(clip, false);
        };
        wheelSteps(moreBtn, (direction, event) => { if (direction > 0) downloadInUserscript(event, true); }, () => settings.download);
      }
      syncDownload = () => {
        downloadBtn.hidden = !settings.download;
        moreBtn.dataset.tip = settings.download ? 'Strongly prefer\nWheel down to download and skip   +' : moreTip;
      };
      syncDownload();
      clipActions.push(downloadBtn);
      rail.append(grip, seg, tasteBtn, sep(), ...clipActions, sep(), endsGroup, playBtn, time, sep(), volBtn, cogBtn, fold, unfold);
      makeDraggable(rail);
      // Every press on our controls: its prompt shows next to it, and the Debug log notes it.
      wrap.addEventListener('click', (e) => {
        const b = e.target instanceof Element ? e.target.closest('button, [role="slider"], .time') : null;
        if (!b || !e.isTrusted) return;
        if (b.closest('.rail, .pill, .seekctl, .qpanel, .tastebox')) noteControl(b);
        pressLog(b.id || b.dataset.mode || b.classList[0] || b.tagName.toLowerCase(), 'click');
      }, true);

      // hide button (E), just below the rail; the controls hide into it
      pill = el('div', { class: 'pill', hidden: '' });
      tuckBtn = iconButton('tuck', 'Hide the controls', 'Hide   E', P.hide, { class: 'ib small' });
      tuckBtn.onclick = () => toggleTucked();
      powerBtn = iconButton('power', 'Turn the controls off', 'Controls off   Shift + X', P.power, { class: 'ib small' });
      powerBtn.onclick = () => setPower(settings.off);
      pillCur = el('span', {}, '0:00');
      pillDur = el('span', {}, '0:00');
      pillTime = el('button', { type: 'button', class: 'time wtip', id: 'pilltime', 'aria-label': 'Show the controls' }, pillCur, pillDur);
      syncStep();
      pillTime.onclick = () => toggleCollapsed(true);
      pillTime.addEventListener('wheel', wheelSeek, { passive: false });
      pill.append(tuckBtn, pillTime, powerBtn);
      makeDraggable(pill);
      // hidden controls show their time, and the parked power button its
      // faint mark, only once the mouse comes near
      addEventListener('pointermove', (e) => {
        if (!inViewer()) return;
        if (!pill.hidden) pill.classList.toggle('near', nearBox(pill, e.clientX, e.clientY));
        if (!rail.hidden) rail.classList.toggle('near', !settings.tucked && nearBox(rail, e.clientX, e.clientY));
      }, { passive: true });

      const volWheel = (e) => {
        if (!takeWheel(e)) return;
        setVolume(settings.volume + (e.deltaY < 0 ? 0.01 : -0.01));
      };
      volBtn.addEventListener('wheel', volWheel, { passive: false });

      // volume
      volPop = el('div', { class: 'pop vol', id: 'volpop', hidden: '' });
      volInput = el('div', { class: 'vtrack', role: 'slider', tabindex: '0', 'aria-label': 'Volume', 'aria-orientation': 'vertical', 'aria-valuemin': '0', 'aria-valuemax': '100' },
        el('div', { class: 'vfill' }), el('div', { class: 'vknob' }));
      const volAt = (y) => {
        const r = volInput.getBoundingClientRect();
        setVolume((r.bottom - y) / r.height);
      };
      let volDrag = false;
      volInput.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        volDrag = true;
        volPop.classList.add('dragging');
        volInput.setPointerCapture(e.pointerId);
        volInput.focus({ preventScroll: true });
        volAt(e.clientY);
      });
      volInput.addEventListener('pointermove', (e) => { if (volDrag) volAt(e.clientY); });
      const volEnd = () => { volDrag = false; volPop.classList.remove('dragging'); };
      volInput.addEventListener('pointerup', volEnd);
      volInput.addEventListener('pointercancel', volEnd);
      volInput.addEventListener('keydown', (e) => {
        const d = { ArrowUp: 0.01, ArrowRight: 0.01, ArrowDown: -0.01, ArrowLeft: -0.01, PageUp: 0.1, PageDown: -0.1 }[e.key];
        if (d === undefined && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        e.stopPropagation();
        setVolume(e.key === 'Home' ? 0 : e.key === 'End' ? 1 : settings.volume + d);
      });
      volOut = el('output', { 'aria-hidden': 'true' });
      volPop.append(volOut, volInput);
      volPop.addEventListener('wheel', volWheel, { passive: false });

      // settings menu
      panel = el('div', { class: 'pop panel', id: 'panel', role: 'menu', 'aria-label': 'Settings', hidden: '', tabindex: '-1' });
      const menuRow = (icon, title, valueEl, onClick) => {
        const b = el('button', { type: 'button', class: 'menurow', role: 'menuitem', 'aria-haspopup': 'true' }, svg(icon), el('span', { class: 'mt' }, title), valueEl, svg(P.chev, 'chev'));
        b.onclick = onClick;
        return b;
      };
      speedValue = el('span', { class: 'mv' });
      lookValue = el('span', { class: 'mv' });
      qualityValue = el('span', { class: 'mv' });
      clickMode = el('span', { class: 'mv', id: 'video-click' });
      startRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.reel), el('span', { class: 'mt' }, 'Show Scroll mode button'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      startRow.onclick = () => {
        settings.showVideoEntry = !settings.showVideoEntry;
        saveSettings();
        syncPanel();
        toast(settings.showVideoEntry ? 'Scroll mode button on' : 'Scroll mode button off · Press V', '', 'eye');
      };
      resolutionRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox', hidden: '' },
        svg(P.bars), el('span', { class: 'mt' }, 'Resolution popup'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      resolutionRow.onclick = () => {
        settings.resolutionNotice = !settings.resolutionNotice;
        if (!settings.resolutionNotice && toastEl.dataset.resolution) toastEl.hidden = true;
        saveSettings();
        syncPanel();
      };
      skipRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.repeat), el('span', { class: 'mt' }, 'More discovery'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      skipRow.onclick = () => { settings.skipRepeats = !settings.skipRepeats; saveSettings(); syncPanel(); };
      barRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.line), el('span', { class: 'mt' }, 'Progress bar'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      barRow.onclick = () => { settings.seekbar = !settings.seekbar; saveSettings(); syncPanel(); syncCollapsed(); syncProgress(); };
      capRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.text), el('span', { class: 'mt' }, 'Caption box'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      capRow.onclick = () => toggleCaption();
      brightRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.pin), el('span', { class: 'mt' }, 'Keep pinned box bright'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      brightRow.onclick = () => { settings.capBright = !settings.capBright; saveSettings(); syncPanel(); if (capGroup && !capGroup.hidden) capShow(); };
      tipsRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.tip), el('span', { class: 'mt' }, 'Tooltips'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      tipsRow.onclick = () => { settings.tips = !settings.tips; saveSettings(); syncLook(); syncPanel(); };
      guideRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.wheel), el('span', { class: 'mt' }, 'Wheel guide on start'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      guideRow.onclick = () => { settings.guide = !settings.guide; saveSettings(); syncPanel(); };
      // Download stays out of sight unless you switch it on (Help → Download button)
      dlRow = el('button', { type: 'button', class: 'menurow', id: 'dl-switch', role: 'switch' },
        svg(P.download), el('span', { class: 'mt' }, 'Download button'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      dlRow.onclick = () => { settings.download = !settings.download; saveSettings(); syncPanel(); syncDownload(); place(); }; // the rail grows or shrinks: move the hide button and menus with it
      themeRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.sun), el('span', { class: 'mt' }, 'Light mode'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      themeRow.onclick = () => { settings.theme = settings.theme === 'light' ? 'dark' : 'light'; saveSettings(); syncLook(); syncPanel(); };
      glassOpacityInput = el('input', { id: 'glass-opacity', type: 'range', min: '25', max: '100', step: '1' });
      glassOpacityOutput = el('output', { for: 'glass-opacity' });
      glassOpacityRow = el('div', { class: 'glass-opacity' },
        el('label', { for: 'glass-opacity' }, 'Glass opacity'), glassOpacityOutput, glassOpacityInput);
      glassOpacityInput.addEventListener('input', () => {
        settings.glassOpacity = Number(glassOpacityInput.value);
        syncGlassOpacity();
        syncTheme();
        if (commentsOpen) paintDrawer();
      });
      glassOpacityInput.addEventListener('change', saveSettings);
      const sizeStep = (d) => () => {
        const i = clamp(TEXT_SCALES.indexOf(settings.size) + d, 0, TEXT_SCALES.length - 1);
        settings.size = TEXT_SCALES[i];
        saveSettings();
        syncLook();
        syncPanel();
        placeMenus();
      };
      sizeMinus = el('button', { type: 'button', 'aria-label': 'Smaller text' }, '−');
      sizePlus = el('button', { type: 'button', 'aria-label': 'Larger text' }, '+');
      sizeLabel = el('span', { class: 'aa', 'aria-live': 'polite' });
      sizeMinus.onclick = sizeStep(-1);
      sizePlus.onclick = sizeStep(1);
      const sizeRow = el('div', { class: 'menurow', role: 'group', 'aria-label': 'Text size' },
        svg(P.size), el('span', { class: 'mt' }, 'Size'), el('span', { class: 'tsz' }, sizeMinus, el('span', { class: 'aa', 'aria-hidden': 'true' }, 'aA'), sizeLabel, sizePlus));
      const followRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.size), el('span', { class: 'mt' }, 'Scale with window'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      followRow.onclick = () => { settings.sizeFollow = settings.sizeFollow === false; saveSettings(); syncLook(); syncPanel(); placeMenus(); };
      syncFollow = () => followRow.setAttribute('aria-checked', String(settings.sizeFollow !== false));
      const keysRow = el('button', { type: 'button', class: 'menurow', role: 'menuitem' }, svg(P.keys), el('span', { class: 'mt' }, 'Help & shortcuts'), el('span', { class: 'mv' }, 'H'));
      keysRow.onclick = () => toggle('help');
      const fullRow = el('button', { type:'button', id:'fullscreen-menu', class:'menurow', role:'menuitem' });
      const fullButton = iconButton('feed-fullscreen', 'Fullscreen feed', 'Fullscreen feed   F', P.fullscreen);
      const syncFull = () => {
        const label = fullRoot() ? 'Exit fullscreen' : 'Fullscreen feed';
        const glyph = fullRoot() ? P.exitFull : P.fullscreen;
        fullButton.replaceChildren(svg(glyph));
        fullButton.setAttribute('aria-label', label);
        fullButton.dataset.tip = label + '   F';
        fullRow.replaceChildren(svg(glyph), el('span', { class:'mt' }, label), el('span', { class:'mv' }, 'F'));
      };
      fullRow.onclick = () => { closeAll(false); toggleFullscreen(); };
      fullButton.onclick = toggleFullscreen;
      syncFull();
      document.addEventListener('fullscreenchange', syncFull);
      const section = label => el('div', { class: 'section-label' }, label);
      mainView = el('div', {},
        section('Playback'), fullRow,
        menuRow(P.speed, 'Playback speed', speedValue, () => showView('speed')),
        menuRow(P.bars, 'Video quality', qualityValue, () => showView('quality')),
        barRow, skipRow,
        section('Interaction'),
        menuRow(P.eye, 'Tap video', clickMode, () => showView('tap')),
        startRow, tipsRow, guideRow,
        section('Display'),
        capRow, brightRow, menuRow(P.eye, 'Appearance', (uiValue = el('span', { class: 'mv' })), () => showView('ui')), keysRow);
      // UI Look: Look and Accent color open a small window beside their row
      const flyRow = (icon, title, valueEl, kind) => {
        const b = el('button', { type: 'button', class: 'menurow', role: 'menuitem', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-controls': 'ui-flyout' }, svg(icon), el('span', { class: 'mt' }, title), valueEl, svg(P.chev, 'chev'));
        b.onclick = () => openFlyout(kind, b);
        return b;
      };
      gradientValue = el('span', { class: 'mv' });
      uiList = el('div', { id: 'ui-look', role: 'group', hidden: '' }, flyRow(P.eye, 'Look', lookValue, 'look'), sizeRow, followRow, flyRow(P.palette, 'Accent color', gradientValue, 'accent'), themeRow, glassOpacityRow);
      subTitle = el('span');
      const back = el('button', { type: 'button', class: 'back', 'aria-label': 'Back' }, svg(P.back), subTitle);
      back.onclick = () => showView('main');
      subList = el('div', { role: 'group' });
      subNote = el('div', { class: 'note', hidden: '' });
      subView = el('div', { hidden: '' }, back, subList, uiList, subNote, resolutionRow);
      flyout = el('div', { class: 'pop panel flyout', id: 'ui-flyout', role: 'dialog', hidden: '' });
      flyout.addEventListener('keydown', (e) => {
        const items = [...flyout.querySelectorAll('button')];
        const i = items.indexOf(origin(e));
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); return closeFlyout(true); }
        if (!d || !items.length) return;
        e.preventDefault();
        e.stopPropagation();
        items[(i + d + items.length) % items.length].focus();
      });
      // a press elsewhere in Settings puts it away (its own row toggles it)
      panel.addEventListener('pointerdown', (e) => { if (flyFor && !e.composedPath().includes(flyFor.row)) closeFlyout(false); }, true);
      panel.addEventListener('scroll', () => placeFlyout(), { passive: true });
      panel.append(el('div', { class: 'panel-title' }, 'Settings', dismissMenu()), mainView, subView);
      // ↑ ↓ move, → opens, ← goes back
      panel.addEventListener('keydown', (e) => {
        if (origin(e).matches('input, select')) return;
        const items = [...(view === 'main' ? mainView : subView).querySelectorAll(view === 'main' ? '.menurow:not([hidden])' : '.back, .choice, .menurow:not([hidden])')];
        const i = items.indexOf(origin(e));
        if (e.key === 'ArrowLeft' && view !== 'main') { e.preventDefault(); e.stopPropagation(); return showView('main'); }
        if (e.key === 'ArrowRight' && view === 'main' && i >= 0 && items[i].hasAttribute('aria-haspopup')) { e.preventDefault(); e.stopPropagation(); return items[i].click(); }
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (i < 0 || !d) return;
        e.preventDefault();
        e.stopPropagation();
        items[(i + d + items.length) % items.length].focus();
      });

      // progress bar
      seekBar = el('div', { class: 'seek', role: 'slider', tabindex: '0', 'aria-label': 'Video position', 'aria-valuemin': '0', hidden: '' });
      bufEl = el('div', { class: 'buffered' });
      fillEl = el('div', { class: 'fill' });
      ghostEl = el('div', { class: 'ghost' });
      knobEl = el('div', { class: 'knob' });
      hoverTime = el('div', { class: 'hovertime' });
      seekA = el('span', { class: 'end a', 'aria-hidden': 'true' }, '0:00');
      seekB = el('span', { class: 'end b', 'aria-hidden': 'true' }, '0:00');
      const track = el('div', { class: 'track' }, bufEl, ghostEl, fillEl, knobEl);
      seekBar.append(seekA, track, seekB, hoverTime);
      seekBar.onkeydown = (e) => {
        const v = currentVideo();
        if (!v || !Number.isFinite(v.duration)) return;
        const delta = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageUp: 30, PageDown: -30 }[e.key];
        if (delta == null && e.key !== 'Home' && e.key !== 'End') return;
        stop(e, () => seekTo(e.key === 'Home' ? 0 : e.key === 'End' ? v.duration : v.currentTime + delta));
      };
      const ratioAt = (x) => { const r = track.getBoundingClientRect(); return r.width ? clamp((x - r.left) / r.width, 0, 1) : 0; };
      let seeking = false;
      seekBar.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        seeking = true;
        seekBar.classList.add('dragging');
        seekBar.setPointerCapture(e.pointerId);
        const v = currentVideo();
        if (v && isFinite(v.duration)) seekTo(ratioAt(e.clientX) * v.duration);
        e.preventDefault();
        e.stopPropagation();
      });
      seekBar.addEventListener('pointermove', (e) => {
        const v = currentVideo();
        const d = v && isFinite(v.duration) ? v.duration : 0;
        hoverTime.textContent = fmt(ratioAt(e.clientX) * d);
        hoverTime.style.left = `${ratioAt(e.clientX) * 100}%`;
        ghostEl.style.width = `${ratioAt(e.clientX) * 100}%`;
        if (seeking && d) seekTo(ratioAt(e.clientX) * d);
      });
      seekBar.addEventListener('wheel', wheelSeek, { passive: false });
      const endSeek = () => { seeking = false; seekBar.classList.remove('dragging'); };
      seekBar.addEventListener('pointerup', endSeek);
      seekBar.addEventListener('pointercancel', endSeek);
      // left of the bar: speed | ⟲ ▶ ⟳ step (one seek step per click)
      seekBackBtn = iconButton('seekback', 'Back', '', P.rewind);
      seekBackBtn.onclick = () => seekBy(-settings.seekStep);
      seekFwdBtn = iconButton('seekfwd', 'Forward', '', P.fwd);
      seekFwdBtn.onclick = () => seekBy(settings.seekStep);
      stepBtn = el('button', { type: 'button', class: 'ib stepb', id: 'seekstep', 'data-tip': 'Seek step · click to change' });
      stepBtn.onclick = cycleStep;
      // the speed playing, next to the end time: click for the next speed, wheel to step
      spdBtn = el('button', { type: 'button', class: 'ib stepb spd', id: 'seekspeed', 'data-tip': 'Speed · click to change' });
      spdBtn.onclick = () => { const s = SPEEDS[(SPEEDS.indexOf(settings.speed) + 1) % SPEEDS.length]; setSpeed(s); toast(s === 1 ? 'Normal speed' : `${s}×`, '', 'speed'); };
      spdBtn.addEventListener('wheel', (e) => { if (!takeWheel(e)) return; noteControl(spdBtn); speedStep(e.deltaY > 0 ? 1 : -1); }, { passive: false });
      seekPlayBtn = iconButton('seekplay', 'Pause', 'Pause   Space', P.pause, { class: 'ib splay' });
      seekPlayBtn.onclick = togglePlay;
      wheelSteps(seekPlayBtn, speedStep);
      // mute: click mutes / brings the volume back, wheel sets the volume
      seekVolBtn = iconButton('seekvol', 'Mute', 'Mute · wheel: volume', P.speaker, { class: 'ib svol' });
      seekVolBtn.append(svg(P.muted, 'mx'));
      seekVolBtn.onclick = () => {
        if (settings.volume > 0) { unmuteTo = settings.volume; setVolume(0); toast('Muted', '', 'muted'); }
        else { setVolume(unmuteTo || 0.2); toast(`Volume ${Math.round(settings.volume * 100)}%`, '', 'speaker'); }
      };
      seekVolBtn.addEventListener('wheel', volWheel, { passive: false });
      // left of the start time: mute | ⟲ ▶ ⟳; right of the end time: speed, step
      seekR = el('div', { class: 'seekctl l', role: 'group', 'aria-label': 'Playback', hidden: '' }, seekVolBtn, el('span', { class: 'sep', 'aria-hidden': 'true' }), seekBackBtn, seekPlayBtn, seekFwdBtn);
      seekRR = el('div', { class: 'seekctl r', role: 'group', 'aria-label': 'Speed and seek step', hidden: '' }, spdBtn, stepBtn, fullButton);
      syncSpeed();
      syncStep();

      // help
      help = el('div', { class: 'help', role: 'dialog', 'aria-label': 'Scroll mode help', hidden: '', tabindex: '-1' });
      const shortcuts = el('button', { class: 'menurow', type: 'button', role: 'switch', 'aria-checked': String(settings.shortcuts) },
        svg(P.keys), el('span', { class: 'mt' }, 'Keyboard shortcuts'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      const helpFoot = el('span', { class: 'foot' });
      const syncShortcuts = () => {
        shortcuts.setAttribute('aria-checked', String(settings.shortcuts));
        help.classList.toggle('nokeys', !settings.shortcuts); // keys shown faded while shortcuts are off
        helpFoot.textContent = settings.shortcuts ? 'H or Esc closes' : 'Esc closes';
      };
      shortcuts.onclick = () => { settings.shortcuts = !settings.shortcuts; saveSettings(); syncShortcuts(); };
      syncShortcuts();
      // Onboarding: start it now, or have it greet you on the next start
      obAgain = el('button', { type: 'button', class: 'menurow', id: 'ob-again', role: 'switch', 'aria-checked': 'false' },
        svg(P.reel), el('span', { class: 'mt' }, 'Onboarding on next start'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      obAgain.onclick = () => {
        const on = onboard.nextStart(obAgain.getAttribute('aria-checked') !== 'true');
        obAgain.setAttribute('aria-checked', String(on));
      };
      const obStart = el('button', { type: 'button', class: 'menurow', id: 'ob-start' }, svg(P.play), el('span', { class: 'mt' }, 'Start onboarding'));
      obStart.onclick = () => { closeAll(false); onboard.open('replay'); };
      // Help: a strip of actions and switches, then six cards. Each row is how (keys, wheel
      // spot or gesture) → what happens, so nothing needs a second line to make sense.
      // Debug: what a bug report needs, shown before it goes anywhere
      const debugRow = el('button', { type: 'button', class: 'menurow', id: 'debug-open', 'aria-expanded': 'false', 'aria-controls': 'debug-box' },
        svg(P.bug), el('span', { class: 'mt' }, 'Debug log'));
      debugText = el('textarea', { class: 'dlog', readonly: '', rows: '8', spellcheck: 'false', 'aria-label': 'Debug log report' });
      const debugNote = el('span', { class: 'dnote' }, 'States, counts, timings and errors only: no names, text, links or IDs. Kept in this tab’s memory; leaves it only when you copy or save.');
      const debugStatus = el('span', { class: 'dstat', role: 'status' });
      const dbtn = (icon, label, id) => el('button', { type: 'button', class: 'tbtn', id }, svg(icon), label);
      const debugCopy = dbtn(P.check, 'Copy report', 'debug-copy');
      const debugSave = dbtn(P.download, 'Save .txt', 'debug-save');
      const debugJson = dbtn(P.save, 'Save .json', 'debug-json');
      const debugRec = dbtn(P.play, 'Start detailed', 'debug-rec');
      const debugMark = dbtn(P.pin, 'Mark issue', 'debug-mark');
      const debugClear = dbtn(P.x, 'Clear log', 'debug-clear');
      let debugTimer = null;
      // The status line: mode, what is held, and the time left of a detailed recording.
      const debugSync = () => {
        clearTimeout(debugTimer);
        const st = diag.stats();
        const left = diag.detailEndsIn();
        const rec = diag.mode === 'detailed';
        debugStatus.textContent = rec
          ? `Detailed recording · ${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')} left · ${st.events} events`
          : `Standard recording · ${st.events} events${st.capture ? ` · detailed capture of ${st.capture} kept` : ''}`;
        debugBox.classList.toggle('rec', rec);
        debugRow.classList.toggle('rec', rec);
        if (debugRec.getAttribute('aria-pressed') !== String(rec)) {
          debugRec.replaceChildren(svg(rec ? P.pause : P.play), rec ? 'Stop recording' : 'Start detailed');
          debugRec.setAttribute('aria-pressed', String(rec));
        }
        if (rec && !debugBox.hidden && !help.hidden) debugTimer = setTimeout(debugSync, 1000);
      };
      const debugFresh = () => {
        const snap = diagSnapshot();
        debugText.value = diagText(snap);
        debugSync();
        return snap;
      };
      debugCopy.onclick = async () => {
        debugFresh();
        const text = debugText.value;
        try { await navigator.clipboard.writeText(text); toast('Report copied', '', 'bug'); }
        catch { debugText.focus(); debugText.select(); toast('Copy blocked: press Ctrl + C', '', 'warn'); }
      };
      // Save the snapshot as a file; the temporary link is revoked whatever happens.
      const saveFile = (body, type, ext) => {
        let url = '';
        try {
          url = URL.createObjectURL(new Blob([body], { type }));
          el('a', { href: url, download: `x-vibe-scroll-${VERSION}-debug.${ext}` }).click();
          toast(`Report saved as .${ext}`, '', 'bug');
        } catch { toast('Couldn’t save the report: use Copy report', '', 'warn'); }
        finally { if (url) setTimeout(() => URL.revokeObjectURL(url), 1000); }
      };
      debugSave.onclick = () => {
        debugFresh();
        saveFile(debugText.value, 'text/plain', 'txt');
      };
      debugJson.onclick = () => saveFile(JSON.stringify(debugFresh(), null, 1), 'application/json', 'json');
      debugRec.onclick = () => {
        if (diag.mode === 'detailed') { diag.stopDetailed(); toast('Recording stopped · kept', '', 'bug'); }
        else { diag.startDetailed(); toast('Detailed recording · 5 min', '', 'bug'); }
        debugFresh();
      };
      debugMark.onclick = () => { const r = diag.mark(); debugFresh(); toast(`Marked #${r?.seq ?? '?'} in the log`, '', 'bug'); };
      let clearUntil = 0;
      function cancelClear() {
        clearUntil = 0;
        debugClear.lastChild.textContent = 'Clear log';
      }
      debugClear.onblur = cancelClear;
      debugClear.onclick = () => {
        if (Date.now() >= clearUntil) {
          clearUntil = Date.now() + 4000;
          debugClear.lastChild.textContent = 'Sure?';
          setTimeout(() => { if (Date.now() >= clearUntil) cancelClear(); }, 4050);
          return;
        }
        cancelClear();
        diag.clear();
        mediaWatch.clear();
        debugFresh();
        toast('Debug log cleared', '', 'bug');
      };
      onDetailEnd = () => { toast('Detailed recording ended · kept', '', 'bug'); if (!debugBox.hidden) debugFresh(); else debugSync(); };
      debugBox = el('div', { class: 'hdebug', id: 'debug-box', hidden: '' }, debugNote,
        el('span', { class: 'dnote' }, 'For feedback, include your browser, feed, steps and what happened. Review the report before sharing it in a ',
          el('a', { href: 'https://github.com/n1Stark/x-vibe-scroll/issues/new', target: '_blank', rel: 'noopener noreferrer' }, 'public GitHub issue'), '.'),
        debugStatus, debugText,
        el('div', { class: 'dact' }, debugMark, debugRec, debugClear, el('span', { class: 'dgap' }), debugCopy, debugSave, debugJson));
      debugRow.onclick = () => {
        debugBox.hidden = !debugBox.hidden;
        debugRow.setAttribute('aria-expanded', String(!debugBox.hidden));
        if (!debugBox.hidden) debugFresh();
        placeMenus();
      };
      const K = (...ks) => ks.map((k) => el('kbd', {}, k));
      helpStep = el('span', {}, '');
      syncStep();
      const W = (where) => [el('span', { class: 'how wheel' }, svg(P.wheel), `scroll ${where}`)];
      const T = (what, icon, cls = '') => [el('span', { class: `how${cls ? ` ${cls}` : ''}` }, ...(icon ? [svg(icon)] : []), what)];
      const card = (icon, title, rows) => el('section', { class: 'hcard' },
        el('h3', {}, svg(icon), title),
        ...rows.flatMap(([how, what]) => [el('span', { class: 'hk' }, ...how), el('span', { class: 'hw' }, what)]));
      help.append(
        el('header', {}, el('h2', {}, 'Scroll mode'), helpFoot, el('a', { class: 'ver', href: 'https://github.com/n1Stark/x-vibe-scroll', target: '_blank', rel: 'noopener noreferrer', 'aria-label': `X Vibe Scroll ${VERSION} on GitHub` }, `X Vibe Scroll ${VERSION}`), dismissMenu()),
        el('div', { class: 'hbar' }, obStart, obAgain, shortcuts, dlRow, debugRow),
        debugBox,
        el('div', { class: 'touch-help' }, 'Swipe to change videos. Tap the video to show controls, then tap the playback strip to seek. Drag the controller or caption to move it.'),
        el('div', { class: 'hgrid' },
          card(P.down, 'Browse', [
            [W('video'), 'Change video'],
            [K('↓', '↑'), 'Next / Previous video'],
            [T('Drag'), 'Up: Next · Down: Previous'],
            [[...T('', P.fullscreen), ...K('F')], 'Toggle fullscreen'],
            [[...T('', P.autonext), ...K('N')], 'Auto-scroll at the end'],
            [[...T('', P.loop), ...K('O')], 'Loop this video'],
            [T('Scrolled back'), 'Replay this video'],
            [K('V'), 'Open / Close Scroll mode'],
          ]),
          card(P.play, 'Playback', [
            [K('Space'), 'Play / Pause'],
            [K('←', '→'), 'Back / Forward 5 s'],
            [[...T('', P.rewind), ...T('', P.fwd)], 'Back / Forward one step'],
            [W('time / bar'), helpStep],
            [T('Step, time'), 'Change seek step'],
            [W('play'), 'Faster / Slower'],
            [W('speaker'), 'Volume, 1% per notch'],
          ]),
          card(P.heart, 'React', [
            [[...T('', P.heart), ...K('L')], 'Like'],
            [[...T('', P.mark), ...K('B')], 'Bookmark'],
            [[...T('', P.repost), ...K('R')], 'Repost'],
            [[...T('', P.talk), ...K('T')], 'Comments'],
          ]),
          card(P.related, 'Feeds', [
            [[...T('Algorithmic', P.related), ...K('C')], 'X’s picks for this video'],
            [[...T('Tailored', P.chili, 'tailored'), ...K('A')], el('span', {}, 'Searches X with your account', betaTag())],
            [[...T('', P.thumbUp), ...T('', P.thumbDown), ...K('+', '−')], 'Prefer / Tune this clip'],
            [T('Quick reactions', P.heart), 'Settings → Tap video'],
            [[...T('Creator', P.creator), ...K('C')], 'Their videos, then back'],
            [T('More discovery', P.repeat), el('span', {}, 'Prioritize unseen clips', betaTag())],
          ]),
          card(P.text, 'Caption box', [
            [K('D'), 'Show / Hide'],
            [T('Top bar'), 'Drag to move'],
            [T('Edges'), 'Drag to resize, double-click resets'],
            [T('Text'), 'Expand or fold'],
            [T('Pin'), 'Stays up with comments open'],
            [T('#tag @user'), 'Opens in a new tab'],
          ]),
          card(P.cog, 'Controls', [
            [K('E'), 'Hide all but time and power'],
            [T('Hidden time'), 'Click to show the controls'],
            [T('Fold'), 'Main buttons only'],
            [K('P'), 'Progress bar On / Off'],
            [[...T('', P.eye), ...K('I')], 'Click shows X’s own controls'],
            [K('⇧ X'), 'Controls off (or ⏻), feed stays'],
            [K('H'), 'This help'],
          ])));

      notice = el('div', { class: 'notice', role: 'status', hidden: '' });
      toastEl = el('div', { class: 'toast', role: 'status', 'aria-live': 'polite', hidden: '' });
      clipSource = el('div', { class: 'toast clip-source', role: 'status', hidden: '' },
        svg(P.x), el('span', {}, 'Picked by X'));

      // caption box
      capAv = el('img', { class: 'capav', alt: '', hidden: '' });
      capUser = el('a', { class: 'capuser', target: '_blank', rel: 'noopener' });
      capPin = iconButton('cappin', 'Pin the caption', settings.capPinned ? 'Unpin' : 'Pin', P.pin, { class: 'ib small', 'aria-pressed': String(settings.capPinned) });
      capPin.onclick = () => {
        settings.capPinned = !settings.capPinned;
        saveSettings();
        capPin.setAttribute('aria-pressed', String(settings.capPinned));
        capPin.dataset.tip = settings.capPinned ? 'Unpin' : 'Pin';
        syncCaption();
        capShow();
      };
      const capOff = iconButton('capoff', 'Turn the caption box off', 'Turn off   D', P.hide, { class: 'ib small' });
      capOff.onclick = () => toggleCaption(false);
      // the post itself, in a new tab (a link: middle click and copy work too)
      capOpen = el('a', { class: 'ib small', id: 'capopen', target: '_blank', rel: 'noopener', 'aria-label': 'Open the post in a new tab', 'data-tip': 'Open post' }, svg(P.open));
      capOpen.addEventListener('click', () => pressLog('open_post', 'click'));
      const capHead = el('div', { class: 'caphead' }, capPin, capOff, capOpen, capAv, capUser);
      capText = el('p', { class: 'captext', tabindex: '0' });
      capText.addEventListener('keydown', e => {
        if (e.target !== capText || !['Enter', ' '].includes(e.key)) return;
        e.preventDefault();
        e.stopPropagation();
        setCaptionExpanded(!capOpened);
      });
      capText.addEventListener('scroll', () => capText.classList.toggle('long', capText.scrollTop + capText.clientHeight < capText.scrollHeight - 2));
      const capGrip = el('div', { class: 'capgrip', 'aria-hidden': 'true' }, svg('<path d="M19 11l-8 8M19 16l-3 3"/>'));
      capBox = el('div', { class: 'capbox', role: 'note', 'aria-label': 'Post text', hidden: '' }, capHead, capText, capGrip);
      capGroup = el('div', { class: 'capgroup', hidden: '' }, capBox);
      capGroup.addEventListener('focusin', capShow);
      capGroup.addEventListener('focusout', () => capRestSoon(4000));
      if (settings.capW) capBox.style.width = `${settings.capW}px`;
      if (settings.capH) capGroup.style.setProperty('--caph', `${settings.capH}px`);
      new ResizeObserver(() => placeCap()).observe(capGroup);
      // Hover restores a faded caption gradually.
      capGroup.addEventListener('mouseenter', () => {
        clearTimeout(capTimer);
        if (!capGroup.classList.contains('faded') && !capGroup.classList.contains('dim')) return;
        capGroup.classList.remove('faded');
        capGroup.classList.add('dim');
        capTimer = setTimeout(() => capGroup.classList.remove('dim'), 1000);
      });
      capGroup.addEventListener('mouseleave', () => capRestSoon(1500));
      // Drag from the header. A short press still clicks links.
      let capSt = null;
      const capEdge = (e) => {
        if (origin(e) instanceof Element && origin(e).closest('.capgrip')) return 'br';
        const b = capBox.getBoundingClientRect();
        if (capBox.hidden || e.clientY > b.bottom || e.clientY < b.top - 2 || e.clientX < b.left - 2 || e.clientX > b.right + 2) return '';
        const top = e.clientY - b.top < 6 ? 't' : '';
        const side = e.clientX - b.left < 8 ? 'l' : b.right - e.clientX < 8 ? 'r' : '';
        return top + side;
      };
      const CURSOR = { l: 'ew-resize', r: 'ew-resize', t: 'ns-resize', tl: 'nwse-resize', tr: 'nesw-resize', br: 'nwse-resize' };
      let capRs = null;
      capGroup.addEventListener('pointermove', (e) => { if (!capRs && !capSt) capBox.style.cursor = origin(e) instanceof Element && origin(e).closest('button, a') ? '' : CURSOR[capEdge(e)] ?? ''; });
      capGroup.addEventListener('pointerdown', (e) => {
        const t = origin(e);
        const edge = e.button === 0 && !(t instanceof Element && t.closest('button, a')) ? capEdge(e) : '';
        if (!edge) return;
        e.preventDefault();
        e.stopPropagation();
        capRs = { edge, x: e.clientX, y: e.clientY, r: capGroup.getBoundingClientRect(), w: capBox.offsetWidth, h: capText.offsetHeight, full: capGroup.classList.contains('full') };
        if (/[tb]/.test(edge)) { // a height drag sets the folded height
          capGroup.style.setProperty('--caph', `${capRs.h}px`);
          capGroup.classList.remove('short', 'full');
        }
        capGroup.classList.add('dragging');
      }, true);
      addEventListener('pointermove', (e) => {
        if (!capRs) return;
        if (!e.buttons) return capRsEnd();
        const { edge, r } = capRs;
        const dx = e.clientX - capRs.x;
        const dy = e.clientY - capRs.y;
        if (edge.includes('r')) capBox.style.width = `${clamp(capRs.w + dx, 180, innerWidth - r.left - 8)}px`;
        if (edge.includes('l')) {
          const w = clamp(capRs.w - dx, 180, r.right - 8);
          capBox.style.width = `${w}px`;
          capGroup.style.left = `${r.right - w}px`;
        }
        if (edge.includes('t')) {
          const h = clamp(capRs.h - dy, 40, r.bottom - 8 - (r.height - capRs.h));
          capGroup.style.setProperty('--caph', `${h}px`);
          capGroup.style.top = `${r.bottom - (r.height - capRs.h) - h}px`;
        }
        if (edge.includes('b')) {
          capGroup.style.setProperty('--caph', `${clamp(capRs.h + dy, 40, innerHeight - r.bottom - 8 + capRs.h)}px`);
          capGroup.style.top = `${r.top}px`;
        }
      }, true);
      function saveCaptionPosition() {
        const r = capGroup.getBoundingClientRect();
        settings.capSpot = { x: (r.left + r.width / 2) / innerWidth, y: r.bottom / innerHeight };
        saveSettings();
        placeCap();
        capRestSoon(1500);
      }
      function capRsEnd() {
        if (!capRs) return;
        const { edge, full } = capRs;
        capRs = null;
        capGroup.classList.remove('dragging');
        const open = full && !/[tb]/.test(edge); // ends folded or unfolded, never in between
        capDragEnd = performance.now();
        if (/[lr]/.test(edge)) settings.capW = capBox.offsetWidth;
        if (/[tb]/.test(edge)) settings.capH = parseFloat(capGroup.style.getPropertyValue('--caph')) || null;
        saveCaptionPosition();
        setCaptionExpanded(open);
      }
      addEventListener('pointerup', capRsEnd, true);
      addEventListener('pointercancel', capRsEnd, true);
      addEventListener('blur', capRsEnd);
      // double-click an edge: back to automatic size
      capGroup.addEventListener('dblclick', (e) => {
        if (capEdge(e)) resetCaptionSize();
      });
      function resetCaptionSize() {
        settings.capW = settings.capH = null;
        saveSettings();
        capBox.style.width = '';
        capGroup.style.removeProperty('--caph');
        placeCap();
      }
      capGroup.addEventListener('pointerdown', (e) => {
        const t = origin(e);
        if (capRs || e.button !== 0 || !(t instanceof Element) || !t.closest('.caphead') || t.closest('button, a')) return;
        capSt = { id: e.pointerId, x: e.clientX, y: e.clientY, r: capGroup.getBoundingClientRect(), moved: false };
      });
      // on the window: a quick flick can leave the box before the drag starts
      addEventListener('pointermove', (e) => {
        if (!capSt) return;
        if (!e.buttons) return capEnd(); // the release went somewhere we didn't hear
        const dx = e.clientX - capSt.x;
        const dy = e.clientY - capSt.y;
        if (!capSt.moved) {
          if (Math.hypot(dx, dy) < 6) return;
          capSt.moved = true;
          capGroup.setPointerCapture(capSt.id);
          capGroup.classList.add('dragging');
        }
        const { r } = capSt;
        capGroup.style.left = `${clamp(r.left + dx, 8, innerWidth - r.width - 8)}px`;
        capGroup.style.top = `${clamp(r.top + dy, 8, innerHeight - r.height - 8)}px`;
      }, true);
      function capEnd() {
        const st = capSt;
        capSt = null;
        if (!st?.moved) return;
        capGroup.classList.remove('dragging');
        capDragEnd = performance.now(); // swallow the click that ends the drag
        saveCaptionPosition();
      }
      capGroup.addEventListener('click', (e) => {
        const a = origin(e) instanceof Element && origin(e).closest('a[href]');
        if (!a || capDragged(e)) return;
        e.preventDefault();
        e.stopPropagation();
        if (new URL(a.href).origin === location.origin) window.open(a.href, '_blank', 'noopener'); // x.com links only
      });
      // a click on the box shows the whole text, a second click folds it
      // (not on its buttons or links, after a drag, or to end a text selection)
      capBox.addEventListener('click', (e) => {
        const t = origin(e);
        if (capDragged(e) || (t instanceof Element && t.closest('a[href], button, .capgrip'))) return;
        const sel = (root.getSelection ? root.getSelection() : getSelection())?.toString();
        if (sel) return;
        setCaptionExpanded(!capOpened);
      });
      let capDragEnd = -1e9;
      const capDragged = (e) => e.isTrusted && performance.now() - capDragEnd < 300; // the click that ends a drag or resize
      capGroup.addEventListener('dragstart', (e) => e.preventDefault()); // links and the avatar never start a native drag
      capGroup.addEventListener('click', (e) => { if (capDragged(e)) { e.preventDefault(); e.stopPropagation(); } }, true);
      addEventListener('pointerup', capEnd, true);
      addEventListener('pointercancel', capEnd, true);
      addEventListener('blur', capEnd);
      guide = el('div', { class: 'guide', hidden: '', 'aria-hidden': 'true' });
      tastePop = el('div', { class: 'pop panel tastebox', id: 'taste-console', role: 'dialog', 'aria-label': 'Algorithm manager', hidden: '', tabindex: '-1' });
      tastePop.addEventListener('wheel', wheelTaste, { passive: false });
      tastePop.addEventListener('pointerout', leaveWheelTaste);
      tastePop.addEventListener('pointerover', (event) => {
        if (wheelTasteTune && tagTuneKey(event.target) === wheelTasteTune) clearTimeout(wheelTasteClose);
      });
      tasteSettings = el('div', { class: 'pop panel taste-settings', id: 'taste-settings', role: 'dialog', 'aria-label': 'Algorithm manager settings', hidden: '' });
      // A click back in Taste closes the sibling panel after the clicked control can run.
      tastePop.addEventListener('click', (e) => {
        if (tasteSettings.hidden || e.target.closest('#taste-cog')) return;
        window.setTimeout(() => closeTasteSettings(false), 0);
      }, true);
      const qMark = iconButton('qmark', 'Bookmark', 'Bookmark', P.mark, { class: 'ib act mark' });
      const qRepost = iconButton('qrepost', 'Repost', 'Repost', P.repost, { class: 'ib act rt' });
      qMark.onclick = () => { toggleAction('bookmark'); quickDone(); };
      qRepost.onclick = () => { toggleAction('repost'); quickDone(); };
      const qLike = iconButton('qlike', 'Like on X', 'Like on X', P.heart, { class: 'ib act like', 'aria-pressed': 'false' });
      qLike.onclick = () => { toggleAction('like'); quickDone(); };
      const qNudge = iconButton('qnudge', 'Show more like this in Tailored', 'Show more like this', P.plus, { class: 'ib act nudge', 'aria-pressed': 'false' });
      qNudge.onclick = () => {
        tailored.nudge();
        syncActions();
        quickDone();
      };
      const qSuper = iconButton('qsuper', 'Strongly prefer · may search X for similar videos', 'Strongly prefer   +', P.thumbUp, { class: 'ib act more', 'aria-pressed': 'false' });
      qSuper.append(svg(P.thumbUp, 'g2'));
      qSuper.onclick = () => { tailored.more(); quickDone(); };
      quick = el('div', { class: 'qpanel', role: 'toolbar', 'aria-label': 'Quick reactions', hidden: '' }, qLike, qMark, qRepost, qNudge, qSuper);
      quick.addEventListener('pointerenter', () => clearTimeout(quickTimer));
      quick.addEventListener('pointerleave', () => quickLater(1800));
      syncQuick = (actions) => {
        if (quick.hidden) return;
        const id = currentTweetId();
        if (id !== quickFor) return closeQuick();
        const a = actions ?? actionState();
        qLike.setAttribute('aria-pressed', String(!!a.liked));
        qLike.setAttribute('aria-disabled', String(!a.canLike));
        const personal = feedNow() === 'tailored';
        qMark.hidden = qRepost.hidden = personal;
        qMark.setAttribute('aria-pressed', String(!!a.marked));
        qMark.setAttribute('aria-disabled', String(!a.canMark));
        qRepost.setAttribute('aria-pressed', String(!!a.reposted));
        qRepost.setAttribute('aria-disabled', String(!a.canRepost));
        qSuper.hidden = !personal;
        qNudge.hidden = !personal || tailored.isNudged(id);
        qSuper.setAttribute('aria-pressed', String(personal && tailored.isMarked(id)));
      };
      // Retry video: shown after 4 s on a post whose video never got a frame. The first
      // press restarts the player where it is; another press reopens the same post in
      // the viewer (same feed, same clip), never another one.
      retryButton = el('button', { type: 'button', class: 'tbtn' });
      retryPanel = el('div', { class: 'video-retry recovery', hidden: '' },
        el('span', { role: 'status' }), retryButton, reportButton());
      retryButton.onclick = () => {
        const id = currentTweetId();
        if (!live() || !id || retryPost !== id) return;
        pressLog('retry_video', 'click');
        const attempt = ++retryTries;
        const op = diag.op('recovery.retry', { source: 'click', attempt }, { key: 'recovery' });
        retrySince = performance.now();
        retryPanel.hidden = true;
        const v = currentVideo();
        const at = performance.now();
        op.confirm(() => {
          if (!live() || currentTweetId() !== id) { op.end('canceled', { reason: 'left' }); return false; }
          return !!currentVideo() && mediaWatch.movedSince(at);
        }, 6000);
        try {
          if (attempt > 1) {
            const user = postAuthor(id).user ?? location.pathname.split('/')[1];
            navigate(viewerUrl(user, id, urlMode()), true);
          } else if (v) {
            if (v.error && !v.currentSrc.startsWith('blob:')) v.load();
            else if (v.currentTime > 0) v.currentTime = v.currentTime; // ask the player to fetch again
            v.play().catch(err => { op.end('failed', { reason: 'error', err }); playRejected(v, err); });
          } else {
            const feed = feedEl();
            if (feed) xPager(feed)?.adjustFocusBy(0);
            refreshDimensions();
          }
        } catch (err) { op.end('failed', { reason: 'error', err }); }
      };
      continueButton = el('button', { type:'button', id:'continue-feed', class:'tbtn video-retry', hidden:'' }, svg(P.autonext), 'Continue feed');
      continueButton.onclick = continueFeed;
      wrap.append(continueButton, retryPanel, startBtn, seekBar, seekR, seekRR, capGroup, rail, pill, volPop, panel, flyout, tastePop, tasteSettings, help, guide, quick, feedback, toastEl, clipSource, notice, hint);
      syncVolume();
      syncPanel();
      wrap.classList.toggle('off', settings.off);
      syncLook();
      powerBtn.dataset.tip = settings.off ? 'Turn on?   Shift + X' : 'Controls off   Shift + X';

      // click outside closes menus
      addEventListener('pointerdown', (e) => {
        if (e.composedPath().includes(host) || !menus().some(([pop]) => pop && !pop.hidden)) return;
        closeAll(false);
        if (!live() || !viewerTarget(origin(e)) || !feedEl()?.contains(e.target)) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        eatClick = true;
        setTimeout(() => (eatClick = false), 1500); // in case no click follows
      }, true);
      // syncLook places the rail, captions, playback groups and open menus together.
      addEventListener('resize', syncLook);

      for (const event of ['playing', 'pause', 'seeked', 'loadedmetadata', 'ended']) {
        addEventListener(event, e => {
          if (!document.hidden && inViewer() && e.target instanceof HTMLVideoElement && e.target === currentVideo()) syncProgress();
        }, true);
      }
      return host;
    }

    function paintPalette(node, id) {
      const [, start, end] = Object.hasOwn(TOKENS.tastePalettes, id) ? TOKENS.tastePalettes[id] : TOKENS.tastePalettes.neon;
      node.style.setProperty('--taste-start', start);
      node.style.setProperty('--taste-end', end);
    }
    function syncTheme() {
      if (wrap && wrap.dataset.palette !== settings.tastePalette) {
        paintPalette(wrap, settings.tastePalette);
        wrap.dataset.palette = settings.tastePalette;
      }
      const theme = settings.look === 'minimal' ? 'dark' : settings.theme;
      const opacity = `${settings.glassOpacity}%`;
      if (wrap && wrap.style.getPropertyValue('--glass-opacity') !== opacity) wrap.style.setProperty('--glass-opacity', opacity);
      if (wrap && wrap.dataset.theme !== theme) wrap.dataset.theme = theme;
    }

    const TOAST_ICON = {
      repeat: P.repeat, brain: P.brain, bars: P.bars, speed: P.speed, text: P.text, power: P.power,
      related: P.related, creator: P.creator, line: P.line, bug: P.bug, end: P.autonext, loop: P.loop, eye: P.eye, speaker: P.speaker, muted: P.muted, tailored: P.tailored, more: P.thumbUp, less: P.thumbDown, download: P.download, search: P.search, wheel: P.wheel,
      warn: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
    };
    // Start button placement.
    let startFor = null;
    let startHide = 0;
    // <start-prompt>
    function hoveredPlayer(t, x, y, boxSel = X.playerBox) {
      if (!(t instanceof Element)) return null;
      const direct = t.closest(boxSel) ?? t.closest('video');
      if (direct) return direct;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const stack = document.elementsFromPoint(x, y);
      for (const layer of stack) {
        const player = layer.closest(boxSel) ?? layer.closest('video');
        if (player) return player;
      }
      const article = t.closest('article') ?? stack.map(layer => layer.closest('article')).find(Boolean);
      const videos = [...(article ?? document).querySelectorAll('video')];
      for (let i = videos.length - 1; i >= 0; i--) {
        const v = videos[i];
        const r = v.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
          return v.closest(boxSel) ?? v;
        }
      }
      return null;
    }
    // X puts its own buttons on some players (Following, the menu, a badge):
    // the start button takes the top right corner, else the top left, else
    // sits just under what holds the right one. It never covers X's buttons.
    const X_HIT = 'a[href], button, [role="button"], [role="link"], [role="menu"], input';
    function xControlAt(x, y, w, h, playerRect) {
      for (const [px, py] of [[x + 2, y + 2], [x + w - 2, y + 2], [x + 2, y + h - 2], [x + w - 2, y + h - 2], [x + w / 2, y + h / 2]]) {
        for (const n of document.elementsFromPoint(px, py)) {
          if (n === host) continue;
          if (n === startFor || n.contains(startFor)) break; // the player itself, or under it
          const c = n.closest(X_HIT);
          if (!c || c.contains(startFor)) continue;
          const cr = c.getBoundingClientRect();
          // Full-player click surfaces (e.g. click-to-open-viewer overlays) are not corner buttons.
          if (playerRect && cr.width >= playerRect.width * 0.6 && cr.height >= playerRect.height * 0.6) continue;
          return cr;
        }
      }
      return null;
    }
    // </start-prompt>
    function placeStart() {
      if (!startFor?.isConnected) return hideStart();
      const r = startFor.getBoundingClientRect();
      if (r.bottom < 40 || r.top > innerHeight - 40 || !r.width) return hideStart();
      const w = startBtn.offsetWidth || 100;
      const h = 34;
      let y = Math.max(0, r.top) + 10;
      let left = false;
      const hit = xControlAt(r.right - 10 - w, y, w, h, r);
      if (hit && !xControlAt(r.left + 10, y, w, h, r)) left = true;
      else if (hit) y = Math.max(y, hit.bottom + 6);
      startBtn.classList.toggle('left', left); // the label opens toward the player
      startBtn.style.left = left ? `${clamp(r.left + 10, 8, innerWidth - 48)}px` : 'auto';
      startBtn.style.right = left ? 'auto' : `${clamp(innerWidth - r.right + 10, 8, innerWidth - 48)}px`;
      startBtn.style.top = `${clamp(y, 8, innerHeight - 40)}px`;
      if (y + h > Math.min(innerHeight, r.bottom)) hideStart(); // no free spot on this player
    }
    let startRecheck = 0;
    function showStartOn(player) {
      clearTimeout(startHide);
      startHide = 0;
      const fresh = startFor !== player;
      startFor = player;
      startBtn.inert = false;
      startBtn.classList.add('on');
      placeStart();
      // X fades its hover buttons in: look again once they are there
      if (fresh) { clearTimeout(startRecheck); startRecheck = setTimeout(() => { if (startFor === player) placeStart(); }, 350); }
    }
    function keepStart() { clearTimeout(startHide); startHide = 0; }
    function hideStart() {
      clearTimeout(startHide);
      startHide = 0;
      startFor = null;
      startBtn.inert = true;
      startBtn.classList.remove('on');
    }
    function hideStartSoon() {
      clearTimeout(startHide);
      startHide = setTimeout(hideStart, 400);
    }

    // Caption box: shown folded for each new video (a click unfolds it, another
    // folds it), then fades unless hovered or pinned. Off from the settings menu.
    let capFor = null;
    let capTimer;
    let capOpened = false; // the user clicked it open for this video
    // At rest: pinned dims (unless "stays bright"), unpinned fades out.
    function capRestSoon(ms) {
      clearTimeout(capTimer);
      capTimer = setTimeout(() => {
        if (capGroup.matches(':hover, :focus-within') || capGroup.classList.contains('dragging')) return;
        if (!capOpened && !capGroup.classList.contains('short')) { capGroup.classList.add('short'); fitCap(); } // folds once, then only a click opens it
        if (!settings.capPinned) capGroup.classList.replace('dim', 'faded') || capGroup.classList.add('faded');
        else capGroup.classList.toggle('dim', !settings.capBright);
      }, ms);
    }
    function capShow() {
      capGroup.classList.remove('faded', 'dim');
      capRestSoon(4000);
    }
    function setCaptionExpanded(open) {
      capGroup.classList.toggle('full', open);
      capGroup.classList.toggle('short', !open);
      capOpened = open;
      capText.setAttribute('aria-label', open ? 'Fold caption' : 'Expand caption');
      capText.scrollTop = 0;
      fitCap();
      placeCap();
    }
    function toggleCaption(force) {
      settings.capOn = typeof force === 'boolean' ? force : !settings.capOn;
      saveSettings();
      syncPanel();
      capFor = null;
      syncCaption();
      toast(settings.capOn ? 'Caption box on' : 'Caption box off · D brings it back', '', 'text');
    }
    // Saved place (centre x, bottom y), else lower centre, clear of the
    // progress bar's hover time. Never on top of the controls.
    function placeCap() {
      if (!capGroup || capGroup.hidden || capGroup.classList.contains('dragging')) return;
      const w = capGroup.offsetWidth;
      const h = capGroup.offsetHeight;
      const maxLeft = Math.max(8, innerWidth - w - 8);
      const p = settings.capSpot ?? { x: 0.5, y: (innerHeight - (settings.seekbar ? 100 : 56)) / innerHeight }; // lower centre, above the progress bar
      let left = clamp(p.x * innerWidth - w / 2, 8, maxLeft);
      const top = clamp(p.y * innerHeight - h, 8, Math.max(8, innerHeight - h - 8));
      for (const c of [rail, pill, drawerEl()]) {
        if (!c || c.hidden || (c === rail && c.classList.contains('tucked')) || !c.offsetWidth) continue;
        const r = c.getBoundingClientRect();
        if (left < r.right + 12 && left + w > r.left - 12 && top < r.bottom + 12 && top + h > r.top - 12) {
          left = clamp(r.left + r.width / 2 > left + w / 2 ? r.left - 12 - w : r.right + 12, 8, maxLeft);
        }
      }
      capGroup.style.left = `${left}px`;
      capGroup.style.top = `${top}px`;
    }
    // Emoji in the browser's own colour emoji font, nothing fetched. Firefox
    // ships Twemoji Mozilla, which has flags even on Windows.
    const EMOJI = (() => {
      try { return new RegExp('(\\p{RGI_Emoji})', 'v'); } catch { return /(\p{Regional_Indicator}{2}|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*)/u; }
    })();
    const emojiNode = (e) => el('span', { class: 'emo' }, e);
    // The box hugs its text: folded, as wide as the lines that show, so a
    // long hidden paragraph never leaves blank space beside short ones.
    function fitCap() {
      if (!capBox || settings.capW) return;
      capBox.style.width = '';
      if (!capGroup.classList.contains('short')) return placeCap();
      const t = capText.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(capText);
      let right = 0;
      for (const r of range.getClientRects()) if (r.width && r.top < t.bottom - 4) right = Math.max(right, r.right);
      if (right) capBox.style.width = `${Math.ceil(right - capBox.getBoundingClientRect().left + 13)}px`;
      placeCap();
    }
    // Text with bold and italic, #hashtags and @users as links (opened in a new tab, so the feed stays).
    function fillCaption(runs) {
      capText.replaceChildren(...runs.map(({ text, b, i }) => {
        const nodes = text.split(/([#@][\p{L}\p{N}_]+)/u).flatMap((part, k) => {
          if (k % 2) {
            const href = part[0] === '#' ? `/hashtag/${encodeURIComponent(part.slice(1))}?src=hashtag_click` : `/${part.slice(1)}`;
            return [el('a', { href, target: '_blank', rel: 'noopener' }, part)];
          }
          return part.split(EMOJI).map((bit, j) => (j % 2 ? emojiNode(bit) : bit)).filter((x) => x !== '');
        });
        return b || i ? el(b ? 'b' : 'i', {}, ...(b && i ? [el('i', {}, ...nodes)] : nodes)) : el('span', {}, ...nodes);
      }));
    }
    // Shown once per video (again if its text arrives late), then rests.
    function syncCaption() {
      if (!capGroup) return;
      // X's rebuilt viewer writes no ?currentTweet=: the post comes from the slide on screen
      const seen = currentTweetId() ? null : live() ? currentPost() : null;
      const id = currentTweetId() || seen?.id;
      const show = settings.capOn && (settings.capPinned || !commentsOpen);
      const runs = show && id ? postRuns(id) : [];
      const text = runs.map((r) => r.text).join('');
      const key = `${id}|${show}|${text}`;
      if (key === capFor) return;
      capFor = key;
      capBox.hidden = capGroup.hidden = !show || !id;
      if (capGroup.hidden) return;
      {
        const { user = seen?.user, avatar } = postAuthor(id);
        capUser.textContent = user ? `@${user}` : '';
        if (user && /^\w{1,15}$/.test(user)) capUser.href = `/${user}`; else capUser.removeAttribute('href');
        capOpen.hidden = !/^\d+$/.test(id);
        if (!capOpen.hidden) capOpen.href = user && /^\w{1,15}$/.test(user) ? `/${user}/status/${id}` : `/i/status/${id}`;
        const avOk = /^https:\/\/pbs\.twimg\.com\//.test(avatar); // X's own image server only
        capAv.hidden = !avOk;
        if (avOk && capAv.src !== avatar) capAv.src = avatar;
        fillCaption(runs);
        setCaptionExpanded(false);
        capText.classList.toggle('long', capText.scrollHeight > capText.clientHeight + 2);
      }
      placeCap();
      capShow();
    }

    let sourcePost = null;
    let sourceTimer;
    function syncClipSource() {
      if (!clipSource) return;
      const id = settings.tips && live() && feedNow() === 'tailored' ? currentTweetId() : null;
      const picked = id && tailored.why?.get(id) === 'x' ? id : null;
      if (picked === sourcePost) return;
      sourcePost = picked;
      clearTimeout(sourceTimer);
      clipSource.hidden = !picked;
      if (picked) sourceTimer = setTimeout(() => { clipSource.hidden = true; }, 1800);
    }

    let toastTimer;
    let toastSeq = 0;
    const TOAST_MS = { near: 1400, show: 1800, out: 160 }; // visible next to its control / elsewhere; fade out (CSS .15 s)
    // The control a prompt belongs to: set by a click on our controls or by its key, used by the next prompt.
    // Quick reactions: open next to the click, above it when there is room.
    let quick = null;
    let quickFor = '';
    let quickTimer = 0;
    let quickWait = 0;
    let syncQuick = () => {};
    const quickOpen = () => !!quick && !quick.hidden;
    function closeQuick() {
      clearTimeout(quickTimer);
      clearTimeout(quickWait);
      if (quick) quick.hidden = true;
    }
    function quickLater(ms) { clearTimeout(quickTimer); quickTimer = setTimeout(closeQuick, ms); }
    function quickDone() { syncQuick(); setTimeout(syncQuick, 250); quickLater(1100); }
    let quickShut = -Infinity;
    function quickAt(x, y, clicks) {
      clearTimeout(quickWait);
      if (performance.now() - quickShut < 500) return; // this click just put it away
      if (clicks > 1 || !quick) return closeQuick(); // a double click is not a request
      quickWait = setTimeout(() => {
        if (!settings.quickReactions || settings.xOverlay || !live() || feedNow() === 'creator') return;
        quickFor = currentTweetId();
        if (!quickFor) return;
        if (feedNow() === 'tailored') tailored.init();
        quick.hidden = false;
        syncQuick();
        const w = quick.offsetWidth;
        const h = quick.offsetHeight;
        const top = y - h - 14 >= 8 ? y - h - 14 : y + 14;
        quick.style.left = `${clamp(x - w / 2, 8, innerWidth - w - 8)}px`;
        quick.style.top = `${clamp(top, 8, innerHeight - h - 8)}px`;
        pressLog('quick reactions', 'click');
        quickLater(4000);
      }, 240);
    }
    // a press anywhere else puts it away
    addEventListener('pointerdown', (e) => { if (quickOpen() && !e.composedPath().includes(quick)) { closeQuick(); quickShut = performance.now(); } }, true);
    let toastNear = null;
    const noteControl = (b) => { toastNear = b ? { el: b, at: performance.now(), box: b.getBoundingClientRect?.(), inPop: !!tastePop?.contains(b) } : null; };
    function reportButton() {
      const button = el('button', { type: 'button', class: 'tbtn' }, 'Debug log');
      button.onclick = () => {
        notice.hidden = true;
        ui.openHelp('debug-open');
        if (debugBox.hidden) help.querySelector('#debug-open').click();
        debugText.focus();
      };
      return button;
    }
    function showNotice(text, action) {
      if (!notice) return;
      const dismiss = iconButton('dismiss-notice', 'Dismiss', null, P.close);
      dismiss.onclick = () => { notice.hidden = true; };
      notice.replaceChildren(el('span', {}, text), ...(action ? [action] : []), dismiss);
      notice.hidden = false;
    }
    function offerUndo(text, undo) {
      const button = el('button', { type: 'button' }, 'Undo');
      const profile = tailored.profile;
      button.onclick = () => {
        notice.hidden = true;
        if (profile !== tailored.profile) return showNotice('Profile changed · review your filters before undoing.');
        undo();
        refreshTaste();
        toast('Preference undone');
      };
      showNotice(text, button);
    }
    function showToast(text, icon, downloadPostUrl, resolution) {
      if (downloadPostUrl) {
        const link = el('a', { href: downloadPostUrl.href ?? downloadPostUrl, target: '_blank', rel: 'noopener noreferrer' }, downloadPostUrl.label ?? 'Open for DownloadHelper');
        return showNotice(text, link);
      }
      if (icon === 'warn') return showNotice(text, help?.hidden ? reportButton() : null);

      if (!toastEl) return;
      const parts = [el('span', {}, text)];
      if (icon === 'tailored' || icon === 'more') parts.unshift(tbadge()); // private Tailored feedback, never an action on X
      else if (TOAST_ICON[icon]) parts.unshift(svg(TOAST_ICON[icon], icon));
      if (resolution) {
        toastEl.dataset.resolution = resolution;
      } else delete toastEl.dataset.resolution;
      toastEl.replaceChildren(...parts);
      const seq = ++toastSeq; // one at a time: a newer message replaces it, an older timer never hides it
      toastEl.classList.remove('out');
      toastEl.hidden = false;
      toastEl.getAnimations().forEach((a) => { a.currentTime = 0; });
      wrap.classList.add('toasting');
      // Where a prompt shows (DESIGN.md → Prompts): next to the control that
      // made it (a click, or its key) on the side facing the video; for the
      // seek buttons just above the progress bar; else beside the controls in
      // the feed, above the start button outside it.
      const anchor = inViewer() ? shown() : startBtn?.classList.contains('on') ? startBtn : null;
      const a = anchor && !anchor.hidden ? anchor.getBoundingClientRect() : null;
      const near = toastNear && performance.now() - toastNear.at < 1200 && inViewer() ? toastNear.el : null;
      const popBox = near && toastNear.inPop && !near.isConnected ? toastNear.box : null; // redrawn under the click: where it was
      toastNear = null;
      if (near?.closest?.('.seekctl')) placeSeek(); // a label that just changed width moves the group first
      const nearBox = near?.isConnected && near.getClientRects().length && !near.closest('[hidden]') ? near.getBoundingClientRect() : null;
      toastEl.classList.toggle('near', !!nearBox); // next to its control: tip-sized
      const w = toastEl.offsetWidth;
      const h = toastEl.offsetHeight;
      let left = innerWidth / 2 - w / 2;
      let top = 18;
      if ((nearBox && tastePop?.contains(near)) || popBox) { // in the Algorithm manager: level with the control (moved outside the box below)
        const box = nearBox ?? popBox;
        left = box.left;
        top = box.top + box.height / 2 - h / 2;
      } else if (nearBox && near.closest('.qpanel, .seekctl')) { // right above its button, centred on it
        const q = near.closest('.qpanel, .seekctl').getBoundingClientRect();
        left = nearBox.left + nearBox.width / 2 - w / 2;
        top = q.top - h - 6;
        const cx = nearBox.left + nearBox.width / 2;
        requestAnimationFrame(() => { // re-centred once laid out (an icon or font can change its width)
          if (seq !== toastSeq || toastEl.hidden) return;
          const w2 = toastEl.offsetWidth;
          toastEl.style.left = `${clamp(cx - w2 / 2, 8, innerWidth - w2 - 8)}px`;
          toastEl.style.top = `${clamp(q.top - toastEl.offsetHeight - 6, 8, innerHeight - toastEl.offsetHeight - 8)}px`;
        });
      } else if (nearBox && near.closest('.seek')) {
        const bar = seekBar.querySelector('.track').getBoundingClientRect();
        left = bar.left + bar.width / 2 - w / 2;
        top = bar.top - h - 14;
      } else if (nearBox && a) {
        const right = a.left + a.width / 2 > innerWidth / 2;
        left = right ? nearBox.left - w - 10 : nearBox.right + 10;
        top = nearBox.top + nearBox.height / 2 - h / 2;
      } else if (a && inViewer()) {
        const right = a.left + a.width / 2 > innerWidth / 2;
        const play = icon === 'speed' && playBtn?.getClientRects().length ? playBtn.getBoundingClientRect() : null;
        const gap = play ? 7 : 10;
        left = right ? a.left - w - gap : a.right + gap;
        const row = play ?? a;
        top = row.top + row.height / 2 - h / 2;
      } else if (a) {
        left = a.right - w;
        top = a.top - h - 10;
      }
      // Never over an open menu or the Algorithm manager: beside it, on the video's side.
      for (const pop of [tastePop, tasteSettings, panel, help, feedback]) {
        if (!pop || pop.hidden || !pop.getClientRects().length) continue;
        const r = pop.getBoundingClientRect();
        if (left >= r.right || left + w <= r.left || top >= r.bottom || top + h <= r.top) continue;
        if (r.right + w + 18 > innerWidth && r.left < w + 18) {
          left = (innerWidth - w) / 2;
          top = r.top - h - 6;
          continue;
        }
        left = r.right + 10 + w <= innerWidth - 8 ? r.right + 10 : r.left - w - 10;
        top = clamp(top, r.top, Math.max(r.top, r.bottom - h));
      }
      // resolution: lower center, clear of the seek bar
      if (resolution) {
        left = innerWidth / 2 - w / 2;
        top = innerHeight - h - 100;
      }
      toastEl.style.left = `${clamp(left, 8, innerWidth - w - 8)}px`;
      toastEl.style.top = `${clamp(top, 8, innerHeight - h - 8)}px`;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => hideToast(seq), nearBox ? TOAST_MS.near : TOAST_MS.show);
    }
    function hideToast(seq = toastSeq) {
      if (seq !== toastSeq) return;
      clearTimeout(toastTimer);
      toastEl.classList.add('out');
      toastTimer = setTimeout(() => { if (seq !== toastSeq) return; toastEl.hidden = true; wrap.classList.remove('toasting'); }, TOAST_MS.out);
    }
    // A key's control on the controls, for where its prompt shows.
    function keyControl(k) {
      const map = { o: loopBtn, n: autoBtn, l: likeBtn, b: markBtn, r: rtBtn, t: talkBtn, Space: playBtn, '+': moreBtn, '=': moreBtn, '-': lessBtn, '_': lessBtn, e: tuckBtn, i: cogBtn,
        c: seg?.querySelector('[data-mode="creator"]'), a: seg?.querySelector('[data-mode="tailored"]') };
      return map[k] ?? null;
    }
    return {
      build,
      syncRetry() {
        const id = live() && !document.hidden ? currentTweetId() : null;
        const v = id && currentVideo();
        const now = performance.now();
        const stalled = v && vw.v === v && vw.id === id && !v.paused && !v.ended &&
          vw.said.includes('l') && now - vw.since > 4000 && Math.abs(v.currentTime - vw.t) <= 0.01;
        if (!id || retryPost !== id || (v && !v.error && v.readyState >= 2 && !stalled)) retrySince = now;
        if (retryPost !== id) { retryTries = 0; refreshed = false; }
        retryPost = id;
        const wait = now - retrySince;
        // Ask X to lay out a missing player once. Never navigate without a click.
        if (id && !v && !refreshed && wait >= 2500 && feedEl()) {
          refreshed = true;
          refreshDimensions();
        }
        const hide = !id || wait < 4000;
        if (!hide && retryPanel.hidden) {
          placeRecovery();
          retryPanel.firstElementChild.textContent = retryTries ? 'Still stuck? Reopen this clip or report the problem.'
            : !v ? 'X hasn’t loaded the player.' : stalled ? 'Playback stalled.' : 'Video didn’t load.';
          retryButton.textContent = retryTries ? 'Reopen clip' : 'Retry video';
        }
        retryPanel.hidden = hide;
        if (tail && !atTail(tail)) tail = null;
        continueButton.hidden = !hide || !canContinue();
        if (!continueButton.hidden) {
          const c = videoColumn();
          continueButton.style.setProperty('--retry-x', Math.round((c.left + c.right) / 2) + 'px');
        }
      },
      syncResolution,
      introGuide,
      showToast, showNotice,
      noteControl,
      keyControl,
      quickAt,
      quickOpen,
      noteTaste: () => noteControl(tastePop?.querySelector('.trk[aria-label="Your taste or surprises"]') ?? null),
      closeQuick,
      toggleFeedback,
      syncCaption,
      toggleCaption,
      syncPower() {
        if (!wrap) return;
        wrap.classList.toggle('off', settings.off);
        pill.classList.remove('near');
        // turning off: the power button blinks four times where it parks, then goes dark
        clearTimeout(pill.blinkTimer);
        pill.classList.toggle('blink', settings.off);
        if (settings.off) pill.blinkTimer = setTimeout(() => pill.classList.remove('blink'), 3600);
        powerBtn.setAttribute('aria-label', settings.off ? 'Turn the controls on' : 'Turn the controls off');
        powerBtn.dataset.tip = settings.off ? 'Turn on?   Shift + X' : 'Controls off   Shift + X';
        if (settings.off) notice.hidden = true;
        syncCollapsed();
      },
      syncPlay,
      syncEnd(changed) {
        if (!endsGroup) return;
        for (const [b, on] of [[loopBtn, settings.loop], [autoBtn, !settings.loop]]) {
          b.setAttribute('aria-checked', String(on));
          b.tabIndex = on ? 0 : -1;
          b.classList.remove('end-pulse');
          if (changed && on) { void b.offsetWidth; b.classList.add('end-pulse'); } // one short beat on the new pick
        }
      },
      syncVolume,
      syncPanel,
      syncQuality,
      syncCollapsed,
      syncProgress,
      syncFeed,
      syncClipSource,
      pulseTailored,
      noteDot,
      refreshTaste, editingTaste, closeTopMenu,
      syncActions,
      syncComments: () => talkBtn?.setAttribute('aria-pressed', String(commentsOpen)),
      placeCap,
      syncTheme,
      pulse,
      toggle,
      closeAll,
      // onboarding: our shadow layer, the real controls its tour points at, and help to return to
      layer: () => wrap,
      anchor(name) {
        if (!rail || rail.hidden) return null;
        if (name === 'feed') return seg;
        if (name === 'taste') return tasteBtn.hidden ? null : tasteBtn;
        if (name === 'settings') return cogBtn;
        if (name === 'hide') return tuckBtn?.hidden ? null : tuckBtn;
        if (name === 'power') return powerBtn;
        if (name === 'feedButton') return seg.querySelector('[aria-checked="true"]') ?? seg.querySelector('button');
        if (name === 'feedButton:tailored') return settings.collapsed && !revealed ? null : seg.querySelector('[data-mode="tailored"]');
        return null;
      },
      showTaste(on) { if (tasteShown !== on) { tasteShown = on; syncFeed(); } },
      reveal(on) { // (time asleep: see setIdle)
        if (revealed === on || !rail) return;
        revealed = on;
        syncCollapsed();
        if (on) { rail.classList.remove('idle'); pill.classList.remove('idle'); }
      },
      endIntro() { introUntil = 0; clearTimeout(introTimer); },
      openHelp(focusId) {
        if (help.hidden) openMenu(help, null);
        help.querySelector(`#${focusId}`)?.focus({ preventScroll: true });
      },
      nearControls: (x, y) => (settings.tucked ? nearBox(pill, x, y) : nearBox(rail, x, y) || nearBox(pill, x, y)) || [seekBar, seekR, seekRR].some((b) => nearBox(b, x, y)),
      anyOpen: () => !!panel && menus().some(([pop]) => !pop.hidden),
      owns: (n) => !!root && n instanceof Node && root.contains(n), // events on window have no node
      nudgeStart() {
        startBtn?.classList.remove('nudge');
        void startBtn?.offsetWidth;
        startBtn?.classList.add('nudge');
      },
      setMode(viewer) {
        if (!host) return;
        if (chatRoute()) hideStart();
        const was = !startBtn.hidden;
        startBtn.hidden = viewer;
        if (was === viewer) {
          if (!viewer) { notice.hidden = true; closeAll(false); capGroup.hidden = true; capFor = null; }
          else hideStart();
          lastActions = '';
          syncCollapsed();
        }
      },
      // fade when idle, unless paused or a menu is open
      setIdle(idle) {
        const on = idle && !settings.off && !ui.anyOpen() && !wrap?.classList.contains('paused') && !touring() && !onboard.blocking();
        rail?.classList.toggle('idle', on);
        pill?.classList.toggle('idle', on);
        wrap?.classList.toggle('idle', on); // the progress bar and its controls sleep too
        // the time stays dim, then goes too after 5 s without you
        clearTimeout(sleepTimer);
        if (!on) { rail?.classList.remove('asleep'); pill?.classList.remove('asleep'); }
        else sleepTimer = setTimeout(() => { rail?.classList.add('asleep'); pill?.classList.add('asleep'); }, 5000);
      },
    };
  })();

  // Show a toast. With a `detail`, it's a problem: the Debug log (and console)
  // get its code and the scrubbed detail, never the toast text. `icon` is a TOAST_ICON key.
  function problemCode(text) {
    const codes = [[/^Tailored: X’s feed changed/, 'tailored_fallback'], [/app state not found/, 'state_missing'], [/feed switch not found/, 'switch_missing'],
      [/sent you back to the post/, 'viewer_bounced'], [/find this video’s post/, 'post_missing'], [/identify this video/, 'clip_unknown'],
      [/video feed wasn’t found/, 'feed_missing'], [/Couldn’t move the feed/, 'scroll_broken'], [/X’s comments/, 'drawer_missing'],
      [/^Couldn’t reach X’s \w+ button/, 'action_button_missing'], [/Viewer not detected/, 'layout_unknown'], [/X’s new viewer/, 'layout_partial'],
      [/Tailored isn’t ready/, 'tailored_unready']];
    return codes.find(([re]) => re.test(text))?.[1] ?? 'other';
  }
  function toast(text, detail, icon) {
    if (detail) diag.ev('ui.problem', { code: problemCode(text), err: detail });
    ui.showToast(text, detail ? 'warn' : icon);
  }

  // Onboarding (docs/ONBOARDING.md): on the first active viewer entry, choose a
  // feed, then an optional five-step tour of the controls. Help replays both.
  // Completion lives in its own x.com localStorage key, per browser profile:
  // { version: 1, feedChosen: true, tour: 'completed' | 'skipped' | 'pending' }.
  // Anything else (missing, corrupt, unreadable) means not done yet.
  // <onboarding>
  const ONBOARD_KEY = 'x-vibe-scroll:onboarding';
  const ONBOARD_TOURS = ['completed', 'skipped', 'pending'];
  const TOUR_STEPS = 5; // feed switch, Algorithm manager, Hide, Turn off, Settings and help
  function onboardParse(raw) {
    try {
      const r = JSON.parse(raw);
      if (r?.version === 1 && r.feedChosen === true) return { feedChosen: true, tour: ONBOARD_TOURS.includes(r.tour) ? r.tour : 'pending' };
    } catch { /* corrupt: not done */ }
    return { feedChosen: false, tour: 'pending' };
  }
  // The lifecycle, free of the DOM: idle → choosing → selecting → touring(step) → idle.
  // A run is 'auto' (first entry), 'choose' (Help: chooser only) or 'replay'
  // (Help: chooser and tour). Every run has a token; a callback from an older
  // run (closed, powered off, left the viewer, replaced) is ignored.
  function createOnboarding(env) {
    let state = 'idle';
    let run = null;
    let token = 0;
    let rec = env.load();
    let shownThisVisit = false; // the automatic chooser comes at most once per viewer visit
    let before = null; // the record Help's next-start switch replaced
    const save = (patch) => { rec = { ...rec, ...patch }; env.save(rec); }; // the memory copy holds if storage fails
    function begin(kind) {
      run = { kind, token: ++token, step: -1 };
      state = 'choosing';
      env.show(run);
      return true;
    }
    function end(why) {
      const r = run;
      state = 'idle';
      run = null;
      token++;
      env.hide(r, why);
    }
    const ob = {
      get state() { return state; },
      get run() { return run; },
      record: () => ({ ...rec }),
      blocking: () => state !== 'idle',
      // Each tick while the viewer is on: open the chooser if no feed was ever chosen here.
      auto() {
        if (state !== 'idle' || shownThisVisit || rec.feedChosen) return false;
        const now = env.load(); // another tab may have finished it
        if (now.feedChosen) { rec = now; return false; }
        shownThisVisit = true;
        return begin('auto');
      },
      leftViewer() {
        shownThisVisit = false;
        if (state !== 'idle') end('exit');
      },
      open(kind) {
        if (state !== 'idle') end('replaced');
        return begin(kind);
      },
      // quiet: chosen without the tour (a click outside the first-run chooser takes Algorithmic)
      async choose(mode, quiet = false) {
        if (state !== 'choosing' || !env.canChoose(mode)) return false; // one transition per choice
        state = 'selecting';
        const t = run.token;
        env.busy(true);
        let ok = false;
        try { ok = await env.switchFeed(mode); } catch { ok = false; }
        if (t !== token) return false;
        env.busy(false);
        if (!ok) { state = 'choosing'; env.failed(); return false; }
        save({ feedChosen: true, ...(run.kind === 'auto' && { tour: quiet ? 'skipped' : 'pending' }) });
        if (run.kind === 'choose' || quiet) { end('chosen'); return true; }
        state = 'touring';
        run.step = 0;
        env.step(run);
        return true;
      },
      // A click outside the chooser: first run goes ahead with Algorithmic; from Help it returns there.
      outside() {
        if (state !== 'choosing') return false;
        if (run.kind === 'auto') return ob.choose('related', true);
        end('dismissed');
        return true;
      },
      // "No controller": counts as chosen (no tour), then the controls power off.
      plain() {
        if (state !== 'choosing') return false;
        save({ feedChosen: true, ...(run.kind === 'auto' && { tour: 'skipped' }) });
        end('plain');
        env.plain();
        return true;
      },
      next() {
        if (state !== 'touring') return;
        if (run.step >= TOUR_STEPS - 1) return ob.done();
        run.step++;
        env.step(run);
      },
      done() { if (state === 'touring') { save({ tour: 'completed' }); end('toured'); } },
      skip() { if (state === 'touring') { if (run.kind === 'auto') save({ tour: 'skipped' }); end('skipped'); } }, // Return from a replay keeps the earlier status
      // Escape or Close: the chooser leaves without a choice; the tour is skipped.
      dismiss() {
        if (state === 'choosing') end('dismissed');
        else ob.skip();
      },
      cancel(why) { if (state !== 'idle') end(why); },
      // Help's "Onboarding on next start": on forgets completion (the chooser comes back at the
      // next viewer entry, not now); off puts back what this page had, if a feed was ever chosen.
      nextStart(on) {
        if (on && rec.feedChosen) { before = rec; rec = { feedChosen: false, tour: 'pending' }; env.clear(); shownThisVisit = true; }
        else if (!on && !rec.feedChosen && before) { rec = before; before = null; env.save(rec); }
        return !rec.feedChosen;
      },
      // Another tab wrote the key: a finished record suppresses a pending automatic opening.
      storage() {
        const now = env.load();
        if (now.feedChosen) rec = { ...rec, ...now };
      },
    };
    return ob;
  }
  // </onboarding>

  // The chooser and tour on screen: a layer in our shadow root that owns
  // input, focus and playback while it is open.
  const onboardView = (() => {
    let layer, card, call, ring, err, exitBtn, creatorNa, callCount, callTitle, callBody, callWhere, callFoot, skipBtn, nextBtn;
    const choices = {};
    let held = null; // { clip, playing } while onboarding holds playback
    let inertWas = null; // #react-root's inert before we set it
    let backTo = ''; // the Help row that started a replay
    let placeKey = '';
    let pressAt = null; // where a press on the backdrop started
    const STEPS = [
      () => ({ anchor: 'feed', title: 'Change your feed', body: 'Switch feeds anytime here.', where: 'The feed switch is at the top of the controls.' }),
      () => ({
        anchor: 'taste', hot: true, title: 'Algorithm manager',
        body: `Choose interests, filter clips and save profiles.${feedNow() === 'tailored' ? '' : ' It appears when you switch to Tailored.'}`,
        where: 'Algorithm manager sits under the feed switch, in the Tailored feed.',
      }),
      () => ({
        anchor: 'hide', title: 'Hide the controls',
        body: `Tuck the controls away and keep just the time and power.${settings.shortcuts ? ' Press E.' : ''} Click the time to bring them back.`,
        where: 'Hide sits under the controls, left of the time.',
      }),
      () => ({
        anchor: 'power', title: 'Turn off',
        body: `Switch the controls off; the feed keeps playing.${settings.shortcuts ? ' Press Shift + X.' : ''} The power button turns them back on.`,
        where: 'Turn off is the power button under the controls, right of the time.',
      }),
      () => ({
        anchor: 'settings', title: 'Settings and help',
        body: `Change appearance and controls here. Open Help & shortcuts here anytime.${settings.shortcuts ? ' Press H for Help.' : ''}`,
        where: 'Controls → Settings (cog) → Help & shortcuts.',
        foot: 'Start it again anytime: Help & shortcuts → Start onboarding.',
      }),
    ];
    const reactRoot = () => document.getElementById('react-root');
    const shadow = () => layer?.getRootNode();
    const box = () => (onboard.state === 'touring' ? call : card);
    const focusables = () => [...box().querySelectorAll('button:not([disabled])')];
    const isInside = (e) => !!layer && e.composedPath().includes(layer);

    function build() {
      const choice = (mode, icon, name, desc, ...extra) => {
        const nameId = `ob-n-${mode}`;
        const ids = [`ob-d-${mode}`, ...extra.map((x) => x.id)].join(' ');
        const b = el('button', { type: 'button', class: 'ob-choice', 'data-mode': mode, 'aria-labelledby': nameId, 'aria-describedby': ids },
          mode === 'tailored' ? tbadge() : svg(icon),
          el('span', { class: 'ob-txt' }, el('span', { class: 'ob-name', id: nameId }, ...name), el('span', { class: 'ob-desc', id: `ob-d-${mode}` }, desc), ...extra));
        b.onclick = () => onboard.choose(mode);
        choices[mode] = b;
        return b;
      };
      creatorNa = el('span', { class: 'ob-note', id: 'ob-na', hidden: '' }, 'Not available: this video’s creator wasn’t found.');
      // not a feed: the controls go off and X's own viewer is left as it is
      const plainBtn = el('button', { type: 'button', class: 'ob-choice', 'data-mode': 'plain', 'aria-labelledby': 'ob-n-plain', 'aria-describedby': 'ob-d-plain' },
        svg(P.power), el('span', { class: 'ob-txt' }, el('span', { class: 'ob-name', id: 'ob-n-plain' }, 'Use X’s controls'), el('span', { class: 'ob-desc', id: 'ob-d-plain' }, 'Watch with X’s regular video viewer.')));
      plainBtn.onclick = () => onboard.plain();
      choices.plain = plainBtn;
      err = el('p', { class: 'ob-err', role: 'alert', hidden: '' });
      exitBtn = el('button', { type: 'button', class: 'ob-exit' });
      exitBtn.onclick = () => onboard.dismiss();
      card = el('div', { class: 'ob-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ob-title', 'aria-describedby': 'ob-intro', tabindex: '-1' },
        el('h2', { id: 'ob-title' }, 'Choose your feed'),
        el('p', { id: 'ob-intro' }, 'Start with a feed. You can change it anytime using the feed switch.'),
        choice('related', P.related, ['Algorithmic'], 'X’s own recommendations for the video you opened.'),
        choice('tailored', P.chili, ['Tailored', el('span', { class: 'beta-tag' }, 'BETA')], 'Rank videos on this device using your interests.',
          el('span', { class: 'ob-note', id: 'ob-private' }, 'Discovery searches X using your account.')),
        choice('creator', P.creator, ['Creator'], 'Videos from the current creator until the feed ends, then back to Algorithmic.', creatorNa),
        plainBtn,
        err, exitBtn);
      callCount = el('div', { class: 'ob-count' });
      callTitle = el('h3', { id: 'ob-ct' });
      callBody = el('p', { id: 'ob-cb' });
      callWhere = el('p', { class: 'ob-where', hidden: '' });
      callFoot = el('p', { class: 'ob-foot', hidden: '' });
      skipBtn = el('button', { type: 'button', class: 'ob-act' }, 'Skip tour');
      skipBtn.onclick = () => onboard.skip();
      nextBtn = el('button', { type: 'button', class: 'ob-act primary' }, 'Next');
      nextBtn.onclick = () => onboard.next();
      call = el('div', { class: 'ob-call', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ob-ct', 'aria-describedby': 'ob-cb', tabindex: '-1', hidden: '' },
        callCount, callTitle, callBody, callWhere, callFoot, el('div', { class: 'ob-actions' }, skipBtn, nextBtn));
      ring = el('div', { class: 'ob-ring', 'aria-hidden': 'true', hidden: '' });
      layer = el('div', { class: 'ob', hidden: '' }, el('div', { class: 'ob-scrim' }), ring, card, call);
      addEventListener('resize', () => { placeKey = ''; sync(); });
    }
    function syncCreator() {
      const ok = !!currentPost();
      choices.creator.disabled = !ok;
      creatorNa.hidden = ok;
    }
    // Hold playback: pause now, and every feed video X tries to start meanwhile.
    function pauseFeed() { for (const v of feedVideos()) if (!v.paused) v.pause(); }
    function holdPlay(e) {
      if (onboard.blocking() && e.target instanceof HTMLVideoElement && feedEl()?.contains(e.target)) e.target.pause();
    }
    function show(run) {
      if (!layer) build();
      const wrapEl = ui.layer();
      if (!wrapEl) return;
      if (layer.parentNode !== wrapEl) wrapEl.append(layer);
      const v = currentVideo();
      held = { clip: currentTweetId(), playing: run.kind === 'auto' || !!(v && !v.paused) }; // on entry X autoplays: that is the intent
      pauseFeed();
      backTo = run.kind === 'auto' ? '' : 'ob-start';
      ui.endIntro();
      ui.closeAll(false);
      const rr = reactRoot();
      if (rr && inertWas === null) { inertWas = rr.hasAttribute('inert'); rr.inert = true; }
      layer.classList.add('choosing');
      ring.hidden = call.hidden = true;
      card.hidden = false;
      err.hidden = true;
      busy(false);
      exitBtn.textContent = run.kind === 'auto' ? 'Close Scroll mode' : 'Return to Help';
      skipBtn.textContent = run.kind === 'auto' ? 'Skip tour' : 'Return';
      syncCreator();
      layer.hidden = false;
      card.scrollTop = 0;
      card.focus({ preventScroll: true });
    }
    function busy(on) {
      for (const b of Object.values(choices)) b.toggleAttribute('aria-busy', on);
      layer?.classList.toggle('busy', on);
    }
    function failed() {
      err.textContent = 'Couldn’t switch to that feed. Try again.';
      err.hidden = false;
      syncCreator();
    }
    function step(run) {
      const s = STEPS[run.step]();
      layer.classList.remove('choosing');
      card.hidden = true;
      call.hidden = false;
      ui.reveal(true);
      ui.showTaste(s.anchor === 'taste');
      callCount.textContent = `${run.step + 1} of ${STEPS.length}`;
      callTitle.textContent = s.title;
      callBody.textContent = s.body;
      callWhere.textContent = s.where;
      callFoot.textContent = s.foot ?? '';
      callFoot.hidden = !s.foot;
      nextBtn.textContent = run.step === STEPS.length - 1 ? 'Done' : 'Next';
      call.dataset.anchor = s.anchor;
      call.classList.toggle('hot', !!s.hot);
      ring.classList.toggle('hot', !!s.hot);
      const [, start, end] = TOKENS.tastePalettes[settings.tastePalette] ?? TOKENS.tastePalettes.neon; // the palette you picked in Algorithm manager
      call.style.setProperty('--taste-start', start);
      call.style.setProperty('--taste-end', end);
      placeKey = '';
      place();
      nextBtn.focus({ preventScroll: true });
    }
    // The callout sits beside its control, on the open side; with no control to
    // point at, it goes to the middle and names where the control is.
    function place() {
      if (call.hidden) return;
      const target = ui.anchor(call.dataset.anchor);
      const r = target?.offsetWidth ? target.getBoundingClientRect() : null;
      const key = r ? `${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)},${innerWidth},${innerHeight}` : `c${innerWidth},${innerHeight}`;
      if (key === placeKey) return;
      placeKey = key;
      const w = call.offsetWidth;
      const h = call.offsetHeight;
      const right = r && r.left + r.width / 2 < innerWidth / 2;
      const x = r && (right ? r.right + 14 : r.left - 14 - w);
      const fits = r && x >= 8 && x + w <= innerWidth - 8;
      call.classList.toggle('center', !fits);
      callWhere.hidden = !!fits;
      ring.hidden = !fits;
      if (!fits) { call.style.left = call.style.top = ''; return; }
      call.style.left = `${x}px`;
      call.style.top = `${clamp(r.top + r.height / 2 - h / 2, 8, Math.max(8, innerHeight - h - 8))}px`;
      const pad = 4;
      Object.assign(ring.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
    }
    function hide(run, why) {
      if (!layer) return;
      layer.hidden = true;
      layer.classList.remove('choosing', 'busy');
      ui.reveal(false);
      ui.showTaste(false);
      const rr = reactRoot();
      if (rr && inertWas !== null) { rr.inert = inertWas; inertWas = null; }
      const h = held;
      held = null;
      if (why === 'replaced' || why === 'exit' || why === 'power') return;
      if (why === 'dismissed') {
        if (run?.kind === 'auto') return close(); // leave the viewer; the chooser comes back next time
        return ui.openHelp(backTo);
      }
      if (run?.kind === 'replay' && (why === 'skipped' || why === 'toured')) return ui.openHelp(backTo); // Return / Done: back where it started
      // chosen, toured or skipped: carry on watching, focus on the feed switch
      if (h?.playing && live() && currentTweetId() === h.clip) {
        const v = currentVideo();
        const vids = slideOf(v)?.querySelectorAll('video');
        for (const x of vids?.length ? vids : [v]) x?.play().catch(err => playRejected(x, err));
      }
      ui.anchor('feedButton')?.focus({ preventScroll: true });
    }
    // Called each tick: keep the video held, the creator choice current and the callout placed.
    function sync() {
      if (!onboard.blocking()) return;
      pauseFeed();
      if (onboard.state === 'choosing') syncCreator();
      if (onboard.state === 'touring') place();
    }
    function moveFocus(d) {
      const list = focusables();
      if (!list.length) return box().focus({ preventScroll: true });
      const i = list.indexOf(shadow()?.activeElement);
      list[i < 0 ? (d > 0 ? 0 : list.length - 1) : (i + d + list.length) % list.length].focus();
    }
    // Registered before every other listener (see the top of the script).
    function guard(e) {
      if (!onboard.blocking()) return;
      const inside = isInside(e);
      if (e.type === 'focusin') {
        if (!inside) box().focus({ preventScroll: true });
        return;
      }
      if (e.type === 'keyup' || e.type === 'keypress') return e.stopImmediatePropagation(); // Space still clicks the focused button
      if (e.type === 'keydown') {
        e.stopImmediatePropagation();
        const t = e.composedPath()[0];
        if (e.key === 'Escape') { e.preventDefault(); if (!e.repeat) onboard.dismiss(); return; }
        if (e.key === 'Tab') { e.preventDefault(); return moveFocus(e.shiftKey ? -1 : 1); }
        if (inside && (e.key === 'Enter' || e.key === ' ') && t instanceof Element && t.closest('button')) return; // activates it
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !e.altKey) { e.preventDefault(); return moveFocus(e.key === 'ArrowDown' ? 1 : -1); }
        if (!e.ctrlKey && !e.metaKey && !e.altKey && typeof e.key === 'string' && (e.key.length === 1 || /^(Arrow|Page|Home|End|Enter)/.test(e.key))) e.preventDefault();
        return;
      }
      if (e.type === 'wheel') {
        e.stopImmediatePropagation();
        const t = e.composedPath()[0];
        if (!(inside && t instanceof Element && t.closest('.ob-card, .ob-call'))) e.preventDefault(); // only our own box scrolls
        return;
      }
      if (inside) {
        // pointer and clicks reach our buttons; a press on the empty backdrop never takes focus away
        const onBox = e.composedPath().some((n) => n === card || n === call);
        if ((e.type === 'pointerdown' || e.type === 'mousedown') && !onBox) e.preventDefault();
        if (e.type === 'pointerdown') pressAt = onBox ? null : [e.clientX, e.clientY];
        // a plain click on the backdrop (not the end of a drag) answers the chooser
        if (e.type === 'click' && !onBox && e.button === 0 && pressAt && Math.hypot(e.clientX - pressAt[0], e.clientY - pressAt[1]) < 8 && onboard.state === 'choosing') onboard.outside();
        return;
      }
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();
    }
    return { show, hide, step, busy, failed, sync, guard, holdPlay };
  })();

  let installReady = !nativeDownloads;
  const onboard = createOnboarding({
    load() {
      if (!installReady) return onboardParse(null);
      try { return onboardParse(localStorage.getItem(ONBOARD_KEY)); } catch { return onboardParse(null); }
    },
    clear() {
      try { localStorage.removeItem(ONBOARD_KEY); } catch { /* storage unavailable */ }
    },
    save(r) {
      try { localStorage.setItem(ONBOARD_KEY, JSON.stringify({ version: 1, feedChosen: r.feedChosen, tour: r.tour })); } catch { /* storage unavailable: kept for this page */ }
    },
    canChoose: (mode) => FEEDS.includes(mode) && (mode !== 'creator' || !!currentPost()),
    // The feed switch's own path; a feed change hops through the post, so wait for it to land.
    switchFeed: (mode) => new Promise((resolve) => {
      if (!switchFeed(mode)) return resolve(false);
      setTimeout(() => resolve(true), hopping() ? 200 : 0);
    }),
    show: (run) => onboardView.show(run),
    hide: (run, why) => onboardView.hide(run, why),
    step: (run) => onboardView.step(run),
    busy: (on) => onboardView.busy(on),
    failed: () => onboardView.failed(),
    plain() {
      if (feedNow() !== 'related') switchFeed('related');
      setPower(false);
    },
  });
  if (nativeDownloads) {
    window.addEventListener('xvs:onboarding-ready', () => {
      installReady = true;
      onboard.storage();
    }, { once: true });
    window.dispatchEvent(new Event('xvs:onboarding-check'));
  }
  addEventListener('storage', (e) => { if (e.key === ONBOARD_KEY || e.key === null) onboard.storage(); });

  // Controls fade after 2.2 s without input.
  let idleTimer;
  function wake() {
    ui.setIdle(false);
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => ui.setIdle(true), 2200);
  }
  // Like the power button: out of sight, faint once the mouse comes near,
  // lit under it. Moving elsewhere on the video leaves them asleep.
  addEventListener('pointermove', (e) => {
    if (!live()) return;
    if (ui.nearControls(e.clientX, e.clientY)) return wake();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => ui.setIdle(true), 500);
  }, { passive: true });

  // Viewer check: which layout X serves on each visit to the viewer. A layout
  // this version doesn't know is reported once per page, instead of a control
  // failing later with a vaguer message.
  // <viewer-check>
  function viewerLayout(find, feeds) {
    for (const [name, sel] of Object.entries(feeds)) if (find(sel)) return name;
    return 'unknown';
  }
  function createViewerCheck({ find, feeds, partial = {}, now, report, grace = 5000 }) {
    let start = null;
    let done = false;
    const told = new Set();
    const tell = (layout) => { if (!told.has(layout)) { told.add(layout); report(layout); } };
    return {
      layout: 'unknown',
      tick(inViewer) {
        if (!inViewer) { start = null; done = false; return; }
        if (done) return;
        if (start === null) start = now();
        this.layout = viewerLayout(find, feeds);
        if (this.layout !== 'unknown') {
          done = true;
          if (partial[this.layout]) tell(this.layout);
        } else if (now() - start >= grace) { // X had time to draw the feed
          done = true;
          tell('unknown');
        }
      },
    };
  }
  // </viewer-check>
  const viewerCheck = createViewerCheck({
    find: (sel) => document.querySelector(sel),
    feeds: X.feeds,
    partial: PARTIAL_LAYOUTS,
    now: () => Date.now(),
    report: (layout) => {
      diag.ev('viewer.layout', { layout });
      if (layout === 'unknown') toast('Viewer not detected · reopen the post and check for updates', `no known feed (${X.feed})`);
      else toast(PARTIAL_LAYOUTS[layout]);
    },
  });

  // <diag-media> Viewer and playback stages for the recorder, observed only:
  // listeners are passive and nothing here plays, pauses, seeks or feeds Tailored.
  // A clip's stages: viewer updated → media attached → source → metadata / data
  // (loading) → playing → progress (currentTime moving forward). Waiting time
  // counts only while the tab is visible and you haven't paused.
  function createMediaWatch(diag, { now, hidden, START_MS = 4000, STALL_MS = 4000, MISSING_MS = 2000 } = {}) {
    const w = { viewer: false, enteredAt: 0, feedSeen: false, feedSaid: false, video: null, clipAt: null, stages: {}, progressed: false, lastT: -1,
      movedAt: 0, idle: 0, tickAt: 0, startSaid: false, stallSaid: false, stallAt: 0, userPauseAt: -Infinity, noMediaAt: 0, noMediaSaid: false };
    const aheadMs = (v) => {
      try {
        for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= v.currentTime + 0.05 && v.buffered.end(i) >= v.currentTime) return (v.buffered.end(i) - v.currentTime) * 1000;
      } catch { /* not readable yet */ }
      return 0;
    };
    const state = (v) => ({ ready: v.readyState, net: v.networkState, paused: v.paused, t: v.currentTime, dur: Number.isFinite(v.duration) ? v.duration : undefined,
      aheadMs: aheadMs(v), visible: !hidden(), userPaused: v.paused && now() - w.userPauseAt < 6e4 });
    const stage = (name) => {
      if (w.stages[name] !== undefined) return;
      w.stages[name] = now() - w.clipAt;
      diag.ev('playback.stage', { stage: name, ms: w.stages[name] });
    };
    function onMedia(e) {
      const v = e.target;
      if (v !== w.video) return;
      if (diag.mode === 'detailed') diag.ev('playback.media', { type: e.type, ...state(v) });
      switch (e.type) {
        case 'loadstart': if (v.currentSrc) stage('source'); break;
        case 'loadedmetadata': stage('source'); stage('metadata'); break;
        case 'loadeddata': stage('data'); break;
        case 'playing': stage('playing'); break;
        case 'waiting': diag.ev('playback.waiting', state(v)); break;
        case 'stalled': diag.ev('playback.stalled', state(v)); break;
        case 'error': diag.ev('playback.error', { code: v.error?.code, ...state(v) }); break;
        case 'pause': diag.ev('playback.paused', { userPaused: now() - w.userPauseAt < 1000, t: v.currentTime }); break;
        default:
      }
    }
    function detach() {
      const v = w.video;
      if (!v) return;
      for (const type of DIAG_MEDIA) v.removeEventListener(type, onMedia);
      if (!v.isConnected) diag.ev('playback.detached');
      w.video = null;
    }
    function attach(v, extra) {
      w.video = v;
      for (const type of DIAG_MEDIA) v.addEventListener(type, onMedia, { passive: true });
      let more = {};
      try { more = typeof extra === 'function' ? extra() : {}; } catch { /* optional detail */ }
      diag.ev('playback.attach', { stream: /^blob:/.test(v.currentSrc) ? 'mse' : v.currentSrc ? 'file' : 'none', loop: v.loop, ...more, ...state(v) });
      if (v.currentSrc) stage('source');
      if (v.readyState >= 1) stage('metadata');
      if (v.readyState >= 2) stage('data');
    }
    function leaveClip(quiet) {
      if (!quiet && w.video && !w.progressed && w.clipAt !== null) {
        const reached = DIAG_STAGES.filter((k) => w.stages[k] !== undefined).at(-1) ?? 'none';
        diag.ev('playback.abandoned', { stage: reached, ms: now() - w.clipAt });
      }
      detach();
    }
    return {
      // Called from the main loop (every 250 ms) with what it already looked up.
      sync({ inViewer, watching = true, held = false, video, feed, pos, mode, off, extra, changed = false }) {
        const t = now();
        const dt = w.tickAt ? Math.min(t - w.tickAt, 1000) : 0;
        w.tickAt = t;
        if (!inViewer) {
          if (w.viewer) {
            leaveClip();
            diag.ev('viewer.exit', { ms: t - w.enteredAt });
            diag.viewerEnd();
            w.viewer = false;
          }
          return;
        }
        if (!w.viewer) {
          w.viewer = true;
          Object.assign(w, { enteredAt: t, feedSeen: false, feedSaid: false, noMediaAt: t, noMediaSaid: false });
          diag.viewerStart();
          diag.ev('viewer.enter', { mode, off });
        }
        if (!watching) { leaveClip(true); w.enteredAt = w.noMediaAt = t; return; } // controls off: X's viewer, not watched
        if (changed || !feed || !video) {
          if (w.video) { leaveClip(); diag.clipRef(null); }
          if (changed) { w.noMediaAt = t; w.noMediaSaid = false; }
        }
        if (!feed) {
          if (!w.feedSaid && t - w.enteredAt >= MISSING_MS) { w.feedSaid = true; diag.ev('viewer.feed_missing', { ms: t - w.enteredAt }); }
          return;
        }
        if (!w.feedSeen) { w.feedSeen = true; if (w.feedSaid) diag.ev('viewer.feed_found', { ms: t - w.enteredAt }); }
        if (!video) {
          if (!w.noMediaSaid && t - w.noMediaAt >= MISSING_MS) { w.noMediaSaid = true; diag.ev('viewer.no_media', { ms: t - w.noMediaAt }); }
          return;
        }
        w.noMediaAt = t;
        w.noMediaSaid = false;
        if (video !== w.video) {
          leaveClip();
          diag.clipRef(video, changed);
          Object.assign(w, { clipAt: t, stages: {}, progressed: false, lastT: video.currentTime, movedAt: t, idle: 0, startSaid: false, stallSaid: false });
          diag.ev('viewer.clip', { pos, ms: t - w.enteredAt });
          attach(video, extra);
        }
        const v = video;
        const ct = v.currentTime;
        const forward = ct > w.lastT + 0.01 && ct - w.lastT < 5 && !v.seeking;
        w.lastT = ct;
        if (forward && !v.paused) {
          if (!w.progressed) { w.progressed = true; stage('progress'); }
          if (w.stallSaid) { w.stallSaid = false; diag.ev('playback.progress_resumed', { ms: t - w.stallAt }); }
          w.movedAt = t;
          w.idle = 0;
          return;
        }
        if (diag.mode === 'detailed' && Math.floor(t / 1000) !== Math.floor((t - dt) / 1000)) diag.ev('playback.tick', state(v));
        const userPaused = v.paused && t - w.userPauseAt < 6e4;
        const nearEnd = Number.isFinite(v.duration) && ct > v.duration - 1;
        const counts = !held && !hidden() && !userPaused && !v.ended && !nearEnd && (!v.paused || !w.progressed);
        if (counts) w.idle += dt;
        if (!w.progressed && !w.startSaid && w.idle >= START_MS) { w.startSaid = true; diag.ev('playback.start_timeout', { ...state(v), ms: t - w.clipAt }); }
        if (w.progressed && !w.stallSaid && w.idle >= STALL_MS) { w.stallSaid = true; w.stallAt = w.movedAt; diag.ev('playback.no_progress', { ...state(v), ms: t - w.movedAt }); }
      },
      // A pause you asked for (our play button or Space): not a failure.
      userPaused() { w.userPauseAt = now(); },
      progressed: () => w.progressed,
      movedSince: (t) => w.movedAt > t,
      clear() { detach(); w.viewer = false; w.tickAt = 0; },
    };
  }
  // </diag-media>
  const mediaWatch = createMediaWatch(diag, { now: () => performance.now(), hidden: () => document.hidden });
  const centeredTwins = (v) => feedVideos().filter((x) => x !== v && x.isConnected && (() => { const r = x.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2; })()).length;
  // One look at the viewer for the recorder (also right before an operation's outcome).
  let observedPost = null;
  let bindingVideo = null;
  let bindingSource = '';
  function mediaSync() {
    const inV = inViewer();
    if (inV && settings.off) return mediaWatch.sync({ inViewer: true, watching: false, mode: feedNow(), off: true });
    const feed = inV ? feedEl() : null;
    const video = feed ? currentVideo() : null;
    const post = inV ? currentTweetId() : null;
    const changed = post !== observedPost;
    observedPost = post;
    const source = video?.currentSrc ?? '';
    const checkBinding = changed || video !== bindingVideo?.deref() || source !== bindingSource;
    if (checkBinding) bindingVideo = video ? new WeakRef(video) : null;
    bindingSource = source;
    mediaWatch.sync({ inViewer: inV, held: inV && onboard.blocking(), changed, feed, video, pos: feed ? Math.round(feed.scrollTop / (feed.clientHeight || innerHeight)) : undefined, mode: feedNow(), off: !!settings.off,
      extra: () => ({ twins: centeredTwins(video) }) });
    if (inV && video && checkBinding) {
      const actual = X.mediaIdInUrl.exec(source)?.[1];
      const expected = actual && repeats.keysOf(post).filter((key) => key.startsWith('m:'));
      const alignment = !actual || !expected.length ? 'unknown' : expected.some((key) => key.match(/\d+$/)?.[0] === actual) ? 'match' : 'different';
      const media = X.mediaOf(getState()?.entities?.tweets?.entities?.[post] ?? visibleTweet(post)).filter(m => m.type === 'video');
      const index = actual ? media.findIndex(m => String(m.id_str ?? m.media_key).split('_').pop() === actual) : -1;
      diag.ev('viewer.media_binding', { alignment, videos: media.length || undefined, mediaIndex: index >= 0 ? index : undefined });
    }
  }
  const diagSource = (src) => (DIAG_SRC.includes(src) ? src : src === 'hidden creator' ? 'hidden-creator' : 'other');
  document.addEventListener('visibilitychange', () => {
    diag.ev('lifecycle.visibility', { visible: !document.hidden });
    if (document.hidden) flushSettings();
    else if (document.getElementById('x-scroll-mode')) safeTick();
  });
  addEventListener('pagehide', (e) => { diag.ev('lifecycle.pagehide', { persisted: !!e.persisted }); diag.cancelAll('teardown'); });

  // Help → Debug log: one sanitized snapshot of the recorder plus an allowlisted
  // state, as text or JSON. Built only when asked; it leaves the page only when
  // you copy or save it.
  const DIAG_STATE = {
    viewer: { inViewer: 'b', layout: ['classic', 'rebuilt', 'unknown'], mode: DIAG_FEED, feed: 'b', xPager: 'b', videos: 'i' },
    video: { playing: 'b', dur: 'n', t: 'n', loop: 'b', ready: 'i', net: 'i', aheadMs: 'ms' },
    settings: { look: ['glass', 'minimal'], theme: ['dark', 'light'], size: 'n', sizeFollow: 'b', feed: DIAG_FEED, loop: 'b', autoAdvance: 'b', seekStep: 'i', seekbar: 'b', collapsed: 'b', tucked: 'b', off: 'b',
      showVideoEntry: 'b', quickReactions: 'b', shortcuts: 'b', tips: 'b', download: 'b', skipRepeats: 'b', speed: 'n', quality: ['best', 'auto', '240', '360', '480', '540', '720', '1080', '1440', '2160'], capOn: 'b', xOverlay: 'b', learnReplies: 'b' },
    tailored: { started: 'b', pagesReceived: 'i', clipsQueued: 'i', pool: 'i', tags: 'i', less: 'i', hidden: 'i', profiles: 'i', active: ['none', 'preset', 'own', 'branch'],
      queuedSearch: 'i', queuedSimilar: 'i', queuedDetail: 'i', shapeSimilar: 'b', shapeDetail: 'b' },
  };
  function diagSnapshot() {
    const ua = navigator.userAgent;
    const browser = (ua.match(/(Edg|OPR)\/(\d+)/) ?? ua.match(/(Firefox|Chrome|Safari)\/(\d+)/) ?? []).slice(1).join(' ') || 'other';
    const os = /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'macOS' : /Android/.test(ua) ? 'Android' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : 'other';
    const feed = inViewer() ? feedEl() : null;
    const v = feed ? currentVideo() : null;
    const t = tailored.ready ? tailored : null;
    const active = !t?.activeProfile ? 'none' : t.activeProfile === BRANCH ? 'branch' : TASTE_PRESETS.some((p) => p.name === t.activeProfile) ? 'preset' : 'own';
    const ahead = (() => { try { for (let i = 0; v && i < v.buffered.length; i++) if (v.buffered.start(i) <= v.currentTime && v.buffered.end(i) >= v.currentTime) return (v.buffered.end(i) - v.currentTime) * 1000; } catch { /* unreadable */ } return undefined; })();
    const queued = (kind) => xSearch.d.queue.filter((e) => !e.retired && (e.query.match(WELL_KEY)?.[1] ?? 'search') === kind).length;
    const raw = {
      viewer: { inViewer: inViewer(), layout: viewerCheck.layout, mode: feedNow(), feed: !!feed, xPager: !!(feed && xPager(feed)), videos: feed ? feedVideos().length : 0 },
      video: v ? { playing: !v.paused, dur: v.duration, t: v.currentTime, loop: v.loop, ready: v.readyState, net: v.networkState, aheadMs: ahead } : {},
      settings,
      tailored: t ? { started: true, pagesReceived: t.stats.received, clipsQueued: t.stats.ranked, pool: t.pool.size, tags: t.typed.length, less: t.lessWords.length, hidden: t.profile.hidden.size, profiles: savedProfiles().length, active,
        queuedSearch: queued('search'), queuedSimilar: queued('similar'), queuedDetail: queued('detail'), shapeSimilar: !!xSearch.template('similar'), shapeDetail: !!xSearch.template('detail') } : { started: false },
    };
    const state = Object.fromEntries(Object.entries(DIAG_STATE).map(([k, spec]) => [k, diagClean(spec, raw[k])[0]]));
    const snap = diag.snapshot({
      app: { name: 'X Vibe Scroll', version: VERSION, runtime: RUNTIME, ...(MANAGER && { manager: MANAGER }) },
      env: { browser, os, window: `${innerWidth}x${innerHeight}`, dpr: Math.round(devicePixelRatio * 100) / 100, reducedMotion: reducedMotion(),
        caps: { checkVisibility: typeof HTMLElement.prototype.checkVisibility === 'function', videoFrameCallback: 'requestVideoFrameCallback' in HTMLVideoElement.prototype,
          mediaSource: typeof MediaSource === 'function', clipboard: typeof navigator.clipboard?.writeText === 'function' } },
      state,
    });
    snap.summary = diagSummary(snap);
    return snap;
  }

  // Main loop: show / hide the UI and restore X on exit.
  let wasInViewer = inViewer();
  let restoreTimer;
  let ticks = 0;
  // Blank video watch: the clip on screen hidden by a style, or playing but
  // stuck without frames. Logged once per clip; a stuck clip gets one nudge
  // (a seek to where it is), which makes the player load again.
  const vw = { v: null, t: -1, since: 0, said: '', op: null };
  function videoWatch(v) {
    if (!v || document.hidden) return;
    const now = performance.now();
    if (vw.v !== v || vw.id !== currentTweetId()) Object.assign(vw, { v, id: currentTweetId(), t: v.currentTime, since: now, said: '', op: null });
    if (v.error && v.error.code !== 1 && !vw.said.includes('e')) {
      vw.said += 'e';
      rescueQuality(v);
    }
    if (v.paused || Math.abs(v.currentTime - vw.t) > 0.01) { vw.t = v.currentTime; vw.since = now; }
    const hidden = typeof v.checkVisibility === 'function' && !v.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    if (hidden && !vw.said.includes('h')) {
      vw.said += 'h';
      let n = v;
      while (n && n !== document.body && getComputedStyle(n).visibility !== 'hidden' && getComputedStyle(n).opacity !== '0' && getComputedStyle(n).display !== 'none') n = n.parentElement;
      diag.ev('playback.hidden', { by: n ? `${n.tagName.toLowerCase()}${n.dataset?.testid ? `.${n.dataset.testid.replace(/\d+/g, '#')}` : ''}`.slice(0, 40) : undefined, guard: guardEl.isConnected, stealth: !!stealthEl?.isConnected });
    }
    const stuck = !v.paused && now - vw.since > 4000 && v.currentTime < (v.duration || Infinity) - 1;
    if (stuck && !vw.said.includes('s')) {
      vw.said += 's';
      // the one nudge per clip, recorded as an operation: confirmed when the
      // clip's time moves forward, canceled if you leave it, else a timeout
      const op = diag.op('recovery.reseek', { trigger: mediaWatch.progressed() ? 'no_progress' : 'start_timeout', attempt: 1, limit: 1 }, { key: 'recovery' });
      const at = performance.now();
      op.confirm(() => {
        if (!live() || currentVideo() !== v) { op.end('canceled', { reason: 'left' }); return false; }
        return mediaWatch.movedSince(at);
      }, 4000, 250);
      vw.op = op;
      try { v.currentTime = v.currentTime; } catch (e) { op.end('failed', { reason: 'error', err: e }); }
    } else if (stuck && !vw.said.includes('l') && vw.op?.done) {
      vw.said += 'l';
      if (!rescueQuality(v)) diag.ev('recovery.limit_reached', { attempt: 1, limit: 1 });
    }
  }
  function tick() {
    if (hopping()) return;
    const now = inViewer();
    if (now && window.__xvsOthers > 0 && !tick.othersSaid) {
      tick.othersSaid = true;
      toast(`Two copies installed · only ${VERSION} runs · remove the other`, '', 'warn');
    }
    if (now && width.original && document.querySelector('[data-immersive-viewer]')) {
      width.off();
      refreshDimensions();
    }
    // A pending cached route can still show the previous video and comments.
    if (now && progress.moving && !progress.moving.done) return;
    mediaSync();
    if (document.hidden && now && wasInViewer) {
      // Preserve playback semantics and watch accounting without painting hidden UI.
      syncLoop();
      tailored.watch();
      if (!settings.off && settings.autoAdvance) checkCreatorEnd();
      return;
    }
    ui.setMode(now);
    ui.syncRetry();
    viewerCheck.tick(now && !settings.off);
    syncLoop(); // our end action while the controls are on; X's loop back otherwise
    tailored.watch(); // finalize after SPA exit and power-off too
    if (ticks++ % 8 === 0) ui.syncTheme();
    if (now && !document.hidden) ui.syncProgress();
    if (now && !settings.off) {
      resumePlayback();
      if (qualityRescue && qualityRescue.id !== currentTweetId()) qualityRescue = null;
      if (repeats.check()) {
        if (useCachedFeed()) {
          tailored.autoSearch();
          xSearch.refill();
        }
        tailored.newVisit(); // a Super Like charges again on each visit
        ui.closeQuick();
        applyQuality(currentVideo());
        keepXUiHidden();
        tailored.skipHidden();
        ui.refreshTaste(); // an open Taste box follows the clip on screen
      }
      repeats.observe();
      if (ticks % 4 === 0) videoWatch(currentVideo());
      if (settings.autoAdvance) checkCreatorEnd(); // Loop or stop: a creator feed's last clip stays
      ui.syncQuality();
      ui.syncPlay();
      ui.syncActions();
      ui.syncFeed();
      ui.syncCaption();
      captionsOff();
    }
    ui.syncClipSource();
    ui.syncResolution();
    if (now && !settings.off) syncComments();
    if (now && !settings.off && installReady) onboard.auto(); // first active entry: choose a feed (the wheel guide waits)
    else if (!now && wasInViewer) onboard.leftViewer();
    if (now && !settings.off && !wasInViewer) { keepXUiHidden(); wake(); if (!onboard.blocking()) ui.introGuide(); toggleComments(false); }
    onboardView.sync();
    if (wasInViewer && !now) {
      releaseViewer();
      restorePlayback();
      resume = null;
      qualityRescue = null;
      ending.video = clipEnd.feed = clipEnd.done = vw.v = repeats.sample = null;
      vw.op = null;
      progress = { pending: 0, failed: false, changed: 0 };
      tail = null;
      if (ownFullscreen && fullRoot()) document.exitFullscreen().catch(() => {});
      if (tailored.activeProfile === BRANCH) tailored.leaveBranch();
      xUiGuard(false);
      // Only the classic layout needs resize events. Do not disturb Chat.
      if (width.original && !chatRoute()) {
        refreshDimensions();
        for (const ms of [120, 400, 900]) setTimeout(() => { if (!inViewer() && !hopping() && !chatRoute()) refreshDimensions(); }, ms);
      }
      // Restore screen.width, switches and removed posts.
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(() => {
        if (inViewer() || hopping()) return;
        const resize = !!width.original;
        width.off();
        if (!resize && !flags.saved.size && !forgotten.length) return;
        const state = getState();
        try { flags.restore(state?.featureSwitch); } catch (e) { warn('switch_restore', e); }
        const tweets = state?.entities?.tweets?.entities;
        for (const f of forgotten) if (tweets && !tweets[f.id]) tweets[f.id] = f.entity;
        forgotten = [];
        if (resize && !chatRoute()) refreshDimensions();
      }, 1000);
    }
    wasInViewer = now;
  }

  // One failing step must not stop the loop; each error is logged once.
  const tickErrors = new Set();
  function safeTick() {
    tickView = {};
    try { tick(); } catch (e) {
      if (!tickErrors.has(e?.message)) { if (tickErrors.size < 50) tickErrors.add(e?.message); diag.ev('lifecycle.tick_error', { err: e }); }
    } finally { tickView = null; }
  }
  function mount() {
    diag.ev('lifecycle.mount');
    const host = ui.build();
    document.body.append(host);
    safeTick();
    setInterval(() => {
      if (!host.isConnected) document.body?.append(host); // put back if the page drops it
      safeTick();
    }, 250);
    if (lateFeed) reopenLateFeed();
  }
  if (document.body) mount();
  else addEventListener('DOMContentLoaded', mount, { once: true });
})();
