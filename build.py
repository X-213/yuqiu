from pathlib import Path
import runpy
import sys

if __name__ == '__main__':
    src = Path(__file__).resolve().parent / 'sports' / 'src'
    sys.path.insert(0, str(src))
    runpy.run_path(str(src / 'build.py'), run_name='__main__')
