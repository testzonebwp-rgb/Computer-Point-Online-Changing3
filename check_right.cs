using System;
using System.Drawing;
class Program {
    static void Main() {
        int notWhiteCount = 0;
        using (Bitmap bmp = new Bitmap("logo.png")) {
            for (int x = bmp.Width - 50; x < bmp.Width; x++) {
                for (int y = 0; y < bmp.Height; y++) {
                    Color c = bmp.GetPixel(x,y);
                    if (c.R != 255 || c.G != 255 || c.B != 255) {
                        Console.WriteLine("Found non-white on right at x=" + x + ", y=" + y + ": " + c.R + ", " + c.G + ", " + c.B);
                        notWhiteCount++;
                        if (notWhiteCount > 5) return;
                    }
                }
            }
        }
    }
}
