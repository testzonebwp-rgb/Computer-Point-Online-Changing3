using System;
using System.Drawing;
class Program {
    static void Main() {
        int notWhiteCount = 0;
        using (Bitmap bmp = new Bitmap("logo.png")) {
            for (int x = 0; x < bmp.Width; x++) {
                for (int y = 0; y < bmp.Height; y++) {
                    if (x < 10 || x > bmp.Width - 11 || y < 10 || y > bmp.Height - 11) {
                        Color c = bmp.GetPixel(x,y);
                        if (c.R != 255 || c.G != 255 || c.B != 255) {
                            notWhiteCount++;
                        }
                    }
                }
            }
        }
        Console.WriteLine("Pixels in the 10px outer border that are NOT pure white: " + notWhiteCount);
    }
}
