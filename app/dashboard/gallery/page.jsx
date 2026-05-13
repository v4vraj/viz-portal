'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Search, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock data
const mockVisualizations = Array.from({ length: 12 }, (_, i) => ({
  id: `viz-${i}`,
  inputImage: `Input ${i + 1}`,
  outputImage: `Output ${i + 1}`,
  productsUsed: [
    { sku: '6028', name: 'Shade: Teal', type: 'Wallpaper', color: '#2d7a7a' },
    { sku: '6029', name: 'Damask Grey', type: 'Wallpaper', color: '#6b7280' },
    { sku: '6038', name: 'Damask Grey', type: 'Texture', color: '#a8956f' },
  ],
}));

export default function GalleryPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [dateRange, setDateRange] = useState('oct-2023');
  const [pincode, setPincode] = useState('');
  const itemsPerPage = 6;
  const totalPages = Math.ceil(mockVisualizations.length / itemsPerPage);

  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentItems = mockVisualizations.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="h-full flex flex-col">
      {/* Filter Section */}
      <div className="bg-white border-b border-slate-200 px-8 py-6 -m-8 mb-6">
        <div className="grid grid-cols-2 gap-6">
          {/* Date Range */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Date Range <span className="text-slate-500 font-normal">(Mandatory - Max 1 month allowed)</span>
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-slate-400" size={18} />
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="pl-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oct-2023">Oct 1, 2023 - Oct 31, 2023</SelectItem>
                  <SelectItem value="nov-2023">Nov 1, 2023 - Nov 30, 2023</SelectItem>
                  <SelectItem value="dec-2023">Dec 1, 2023 - Dec 31, 2023</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Pincode */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Pincode <span className="text-slate-500 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={18} />
              <Input
                type="text"
                placeholder="Enter pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentItems.map((viz) => (
            <div
              key={viz.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Input & Output Images */}
              <div className="grid grid-cols-2 gap-1 bg-slate-100">
                <div className="aspect-square bg-slate-300 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs font-medium text-slate-600">Input Image</p>
                    <p className="text-xs text-slate-500 mt-1">{viz.inputImage}</p>
                  </div>
                </div>
                <div className="aspect-square bg-slate-400 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs font-medium text-white">Output Image</p>
                    <p className="text-xs text-slate-200 mt-1">{viz.outputImage}</p>
                  </div>
                </div>
              </div>

              {/* Products Section */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Products Used</h3>

                {/* Color Swatches */}
                <div className="flex gap-2 mb-4">
                  {viz.productsUsed.map((product, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1" title={product.name}>
                      <div
                        className="w-10 h-10 rounded-md border border-slate-300 shadow-sm"
                        style={{ backgroundColor: product.color }}
                      ></div>
                      <p className="text-xs text-slate-600 text-center max-w-[60px] truncate">
                        SKU {product.sku}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Product Details */}
                <div className="space-y-2 mb-4 bg-slate-50 p-3 rounded border border-slate-150">
                  {viz.productsUsed.map((product, idx) => (
                    <div key={idx} className="text-xs">
                      <p className="font-medium text-slate-900">
                        SKU {product.sku} - {product.name}
                      </p>
                      <p className="text-slate-600">{product.type}</p>
                    </div>
                  ))}
                </div>

                {/* Download Button */}
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white h-9">
                  <Download size={16} className="mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-8 mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={18} />
          </Button>

          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className={currentPage === page ? 'bg-teal-600 hover:bg-teal-700' : ''}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
