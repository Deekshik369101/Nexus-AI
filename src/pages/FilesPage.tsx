import { useState } from 'react';
import { 
  File, 
  Upload, 
  MoreVertical, 
  Download, 
  Trash2, 
  Search,
  Grid,
  List as ListIcon,
  Filter,
  FileText,
  Image as ImageIcon,
  FileArchive,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, Card, Input } from '../components/ui/Base';
import { cn, formatFileSize, formatDate } from '../utils';

type FileType = 'pdf' | 'image' | 'doc' | 'archive';

interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size: number;
  updatedAt: string;
}

export default function FilesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [files] = useState<FileItem[]>([
    { id: '1', name: 'Annual Report 2024.pdf', type: 'pdf', size: 2500000, updatedAt: new Date().toISOString() },
    { id: '2', name: 'Product_Mockups.zip', type: 'archive', size: 12500000, updatedAt: new Date().toISOString() },
    { id: '3', name: 'Team_Photo.jpg', type: 'image', size: 800000, updatedAt: new Date().toISOString() },
    { id: '4', name: 'Research_Notes.doc', type: 'doc', size: 45000, updatedAt: new Date().toISOString() },
  ]);

  const getIcon = (type: FileType) => {
    switch (type) {
      case 'pdf': return <FileText className="w-6 h-6 text-rose-400" />;
      case 'image': return <ImageIcon className="w-6 h-6 text-indigo-400" />;
      case 'archive': return <FileArchive className="w-6 h-6 text-amber-400" />;
      default: return <File className="w-6 h-6 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
           <h2 className="text-2xl font-bold tracking-tight">Your Files</h2>
           <p className="text-zinc-500 text-sm">Organize and manage your workspace assets.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="secondary" className="gap-2">
              <Download className="w-4 h-4" /> Export All
           </Button>
           <Button className="gap-2 shadow-indigo-500/20">
              <Upload className="w-4 h-4" /> Upload
           </Button>
        </div>
      </header>

      {/* Upload Zone */}
      <div className="border-2 border-dashed border-zinc-800 bg-zinc-900/20 rounded-2xl p-10 text-center space-y-4 hover:bg-zinc-900/40 hover:border-zinc-700 transition-all group cursor-pointer">
         <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8 text-zinc-500 group-hover:text-indigo-400" />
         </div>
         <div className="space-y-1">
            <p className="font-medium">Drop files here or click to upload</p>
            <p className="text-sm text-zinc-500">PDF, Documents, Images (up to 100MB)</p>
         </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 bg-zinc-900/50 p-2 rounded-xl border border-zinc-800">
         <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative w-full">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
               <input 
                 placeholder="Filter files..." 
                 className="w-full bg-[#09090b] border border-zinc-800 rounded-lg py-1.5 pl-9 pr-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
               />
            </div>
            <Button variant="secondary" size="icon" className="shrink-0">
               <Filter className="w-4 h-4" />
            </Button>
         </div>
         <div className="flex items-center gap-1 p-1 bg-[#09090b] rounded-lg border border-zinc-800">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-1.5 rounded-md transition-colors", viewMode === 'grid' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300")}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-1.5 rounded-md transition-colors", viewMode === 'list' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300")}
            >
              <ListIcon className="w-4 h-4" />
            </button>
         </div>
      </div>

      {/* Grid View */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {files.map((file) => (
              <Card key={file.id} className="p-4 group hover:border-zinc-700 transition-all flex flex-col gap-4 relative overflow-hidden">
                <div className="flex items-start justify-between">
                   <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                      {getIcon(file.type)}
                   </div>
                   <button className="p-1 hover:bg-zinc-800 rounded text-zinc-500">
                      <MoreVertical className="w-4 h-4" />
                   </button>
                </div>
                <div>
                   <h4 className="text-sm font-semibold truncate group-hover:text-indigo-400 transition-colors">{file.name}</h4>
                   <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                     {formatFileSize(file.size)} • {formatDate(file.updatedAt)}
                   </p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                   <Button variant="ghost" size="sm" className="flex-1 text-[10px] h-8 gap-2 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400">
                      <Sparkles className="w-3 w-3" /> Summarize
                   </Button>
                </div>
              </Card>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/20 overflow-hidden"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/50 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                 <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Size</th>
                    <th className="px-6 py-4">Modified</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                 {files.map((file) => (
                    <tr key={file.id} className="hover:bg-zinc-800/30 transition-colors group">
                       <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                             {getIcon(file.type)}
                             <span className="font-medium group-hover:text-indigo-400 transition-colors">{file.name}</span>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-zinc-400">{formatFileSize(file.size)}</td>
                       <td className="px-6 py-4 text-zinc-400">{formatDate(file.updatedAt)}</td>
                       <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                             <Button variant="ghost" size="icon" className="h-8 w-8"><Sparkles className="w-3.5 h-3.5 text-indigo-400" /></Button>
                             <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="w-3.5 h-3.5" /></Button>
                             <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-rose-500"><Trash2 className="w-3.5 h-3.5" /></Button>
                          </div>
                       </td>
                    </tr>
                 ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
