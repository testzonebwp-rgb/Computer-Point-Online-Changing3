using System;
using System.Drawing;
class Program {
    static void Main() {
        int notWhiteCount = 0;
        using (Bitmap bmp = new Bitmap("logo.png")) {
            for (int x = 0; x < 50; x++) {
                for (int y = 0; y < bmp.Height; y++) {
                    Color c = bmp.GetPixel(x,y);
                    if (c.R != 255 || c.G != 255 || c.B != 255) {
                        Console.WriteLine("Found non-white at x=" + x + ", y=" + y + ": " + c.R + ", " + c.G + ", " + c.B);
                        notWhiteCount++;
                        if (notWhiteCount > 10) return;
                    }
                }
            }
        }
    }
}
