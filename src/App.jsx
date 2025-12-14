import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Search, 
  Bell, 
  Menu, 
  X, 
  ChevronRight, 
  Trash2, 
  ShieldAlert, 
  ShieldCheck,
  Mail, 
  MapPin, 
  Globe, 
  Phone, 
  LogOut,
  TrendingUp,
  Activity,
  UserCheck,
  Save,
  Edit3,
  Clock,
  MessageSquare,
  BarChart2,
  Plus,
  UserMinus,
  RotateCcw,
  Check,
  Camera,
  Lock,
  Filter,
  ChevronDown,
  Archive,
  Send,
  MessageSquarePlus
} from 'lucide-react';

// --- Utilities ---

const generateRandomTime = () => {
  const minutes = Math.floor(Math.random() * 59) + 1;
  return {
    value: minutes,
    label: `${minutes}m ago`
  };
};

const shuffleArray = (array) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

// Comic style avatars using 'Micah'
const generateAvatar = (seed) => `https://api.dicebear.com/7.x/micah/svg?seed=${seed}&backgroundColor=e5e7eb,b6e3f4,c0aede,d1d4f9,ffd5dc`;

const AVAILABLE_AVATARS = [
  'Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Jamie', 'Riley', 'Avery'
];

const LATIN_COMMENTS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
  "Duis aute irure dolor in reprehenderit in voluptate velit.",
  "Excepteur sint occaecat cupidatat non proident.",
  "Sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Adipiscing elit pellentesque habitant morbi tristique.",
  "Faucibus scelerisque eleifend donec pretium vulputate sapien."
];

const generateComments = () => {
  const count = Math.floor(Math.random() * 6); // 0 to 5 comments
  if (count === 0) return [];
  
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    user: AVAILABLE_AVATARS[Math.floor(Math.random() * AVAILABLE_AVATARS.length)],
    text: LATIN_COMMENTS[Math.floor(Math.random() * LATIN_COMMENTS.length)]
  }));
};

// --- Shared Components ---

const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 dark:bg-slate-700 rounded ${className}`}></div>
);

const PseudoMap = ({ address }) => (
  <div className="relative w-full h-48 bg-emerald-50/50 dark:bg-slate-700/50 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600">
    <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-px opacity-10 pointer-events-none">
      {[...Array(24)].map((_, i) => (
        <div key={i} className="bg-slate-400"></div>
      ))}
    </div>
    
    <div className="absolute top-1/2 left-0 w-full h-2 bg-slate-300/50 -translate-y-1/2"></div>
    <div className="absolute top-0 left-1/3 w-2 h-full bg-slate-300/50"></div>
    
    <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-full flex flex-col items-center animate-bounce duration-1000">
       <MapPin className="text-red-500 fill-red-500 w-8 h-8 drop-shadow-lg z-10" />
       <div className="w-2 h-1 bg-black/20 rounded-full mt-1 blur-[1px]"></div>
    </div>
    
    <div className="absolute bottom-2 left-2 right-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm px-3 py-2 rounded-lg text-xs font-bold shadow-sm border border-slate-100 dark:border-slate-600 truncate flex items-center">
      <MapPin className="w-3 h-3 mr-1 text-red-500" />
      {address.street}, {address.city}
    </div>
  </div>
);

const AnalyticsChart = ({ reach }) => {
  const data = useMemo(() => {
    const base = Math.floor(reach / 7);
    return Array.from({ length: 7 }, () => Math.max(5, base + Math.floor(Math.random() * 20 - 10)));
  }, [reach]);
  
  return (
    <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700">
      <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Post Reach (Last 7 Days)</h4>
      <div className="flex items-end justify-between h-32 gap-2 pt-4 pb-2">
        {data.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end items-center group h-full">
            <div 
              className="w-full bg-indigo-300 dark:bg-indigo-600 rounded-t-sm group-hover:bg-indigo-500 transition-all duration-300 relative"
              style={{ height: `${Math.min(100, (h / Math.max(...data)) * 100)}%` }}
            >
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] bg-slate-800 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {h} views
              </span>
            </div>
            <span className="text-[10px] text-slate-400 mt-2">D{i+1}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 text-right text-xs text-slate-500">
         Total Reach: <span className="font-bold text-slate-800 dark:text-white">{reach}</span>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-300">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 dark:text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className="text-emerald-500 font-medium flex items-center">
        <TrendingUp className="w-4 h-4 mr-1" />
        {trend}
      </span>
      <span className="text-slate-400 ml-2">vs last month</span>
    </div>
  </div>
);

const UserCard = ({ user, onClick }) => {
  return (
    <div 
      onClick={() => onClick(user)}
      className="group bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden"
    >
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${user.banned ? 'from-rose-500 to-red-600' : 'from-indigo-500 to-purple-500'} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img 
            src={user.avatarUrl} 
            alt={user.name} 
            className={`w-16 h-16 rounded-full border-2 bg-indigo-50 ${user.banned ? 'grayscale opacity-70 border-slate-200' : 'border-indigo-100 dark:border-slate-600 group-hover:border-indigo-500'} transition-all duration-300`}
          />
          <div className={`absolute bottom-0 right-0 w-4 h-4 border-2 border-white dark:border-slate-800 rounded-full ${
            user.banned ? 'bg-red-500' : 
            user.status === 'Away' ? 'bg-amber-400' : 'bg-emerald-500'
          }`}></div>
        </div>
        <div>
          <h3 className={`font-bold transition-colors ${user.banned ? 'text-slate-500 line-through' : 'text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400'}`}>
            {user.name}
          </h3>
          <p className="text-slate-500 text-sm">@{user.username}</p>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
          <Mail className="w-4 h-4 mr-2" />
          <span className="truncate">{user.email}</span>
        </div>
        <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm">
          <MapPin className="w-4 h-4 mr-2" />
          <span className="truncate">{user.address.city}</span>
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
        {user.banned ? (
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 flex items-center">
            <ShieldAlert className="w-3 h-3 mr-1" /> Banned
          </span>
        ) : user.status === 'Away' ? (
           <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
            Away
          </span>
        ) : (
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
            Active
          </span>
        )}
        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transition-colors" />
      </div>
    </div>
  );
};

const PostCard = ({ post, author, onDelete, onAuthorClick, canDelete }) => {
  const [showComments, setShowComments] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const comments = post.comments || [];

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 mb-4">
      <div className="flex justify-between items-start mb-4">
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => onAuthorClick && onAuthorClick(author)}
        >
          {author && (
             <div className="relative">
                <img src={author.avatarUrl} alt={author.name} className="w-10 h-10 rounded-full bg-indigo-50 border border-slate-200 group-hover:border-indigo-500 transition-colors" />
             </div>
          )}
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors">
              {author ? author.name : 'Unknown Author'}
            </h4>
            <span className="text-xs text-slate-400 flex items-center">
               <Clock className="w-3 h-3 mr-1" />
               {post.timestampLabel || 'Just now'}
            </span>
          </div>
        </div>
        {canDelete && (
          <button 
            onClick={(e) => { e.stopPropagation(); onDelete(post.id); }}
            className="text-slate-400 hover:text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
            title="Delete Post"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 capitalize leading-snug">
        {post.title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
        {post.body}
      </p>
      
      {/* Action Buttons */}
      <div className="mt-4 flex items-center space-x-2 border-t border-slate-50 dark:border-slate-700/50 pt-3">
        <button 
          onClick={() => { setShowComments(!showComments); setShowAnalytics(false); }}
          className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center ${showComments ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
        >
          <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
          Comments ({comments.length})
        </button>
        <button 
          onClick={() => { setShowAnalytics(!showAnalytics); setShowComments(false); }}
          className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center ${showAnalytics ? 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' : 'text-slate-500 hover:text-purple-600 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
        >
          <BarChart2 className="w-3.5 h-3.5 mr-1.5" />
          Analytics
        </button>
      </div>

      {showComments && (
        <div className="mt-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 animate-fadeIn">
           {comments.length > 0 ? (
             <div className="space-y-3">
                {comments.map(c => (
                  <div key={c.id} className="flex gap-3 text-sm">
                     <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600 shrink-0">
                        {c.user.charAt(0)}
                     </div>
                     <div>
                        <p className="font-semibold text-slate-800 dark:text-white text-xs">{c.user}</p>
                        <p className="text-slate-600 dark:text-slate-400">{c.text}</p>
                     </div>
                  </div>
                ))}
             </div>
           ) : (
             <div className="text-center py-4">
               <MessageSquare className="w-6 h-6 text-slate-300 mx-auto mb-2" />
               <p className="text-slate-500 text-sm">No comments yet.</p>
             </div>
           )}
        </div>
      )}

      {showAnalytics && (
        <div className="animate-fadeIn">
          <AnalyticsChart reach={post.reach} />
        </div>
      )}
    </div>
  );
};

// --- Views ---

const DeletedPostsView = ({ deletedPosts, handleRestorePost }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Deleted Posts</h2>
          <p className="text-slate-500 text-sm">Review and restore removed content</p>
        </div>
      </div>

      {deletedPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-96 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 text-slate-400">
           <Trash2 className="w-12 h-12 mb-4 opacity-50" />
           <p>Posts removed by admin will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {deletedPosts.map(post => (
            <div key={post.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center group shadow-sm hover:shadow-md transition-all">
               <div className="flex-1 min-w-0 pr-4">
                  <h3 className="font-bold text-slate-800 dark:text-white truncate">{post.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{post.body}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs">
                     <span className="text-slate-400">Original Author: <span className="font-medium text-slate-600 dark:text-slate-300">{post.authorName}</span></span>
                     <span className="text-red-400 bg-red-50 dark:bg-red-900/10 px-2 py-0.5 rounded">Deleted by {post.deletedBy}</span>
                  </div>
               </div>
               <button 
                 onClick={() => handleRestorePost(post.id)}
                 className="flex items-center px-4 py-2 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors font-medium text-sm whitespace-nowrap"
               >
                 <RotateCcw className="w-4 h-4 mr-2" />
                 Restore Post
               </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashboardView = ({ users, posts, setActiveTab, admins, setAdmins, currentUser, handleUserClick }) => {
  const [newAdminName, setNewAdminName] = useState('');
  
  // Stats Calculation
  const statsUsers = users.filter(u => !u.banned);
  const totalUsersCount = statsUsers.length;
  const activeSessionsCount = users.filter(u => u.status === 'Active' && !u.banned).length;
  const engagementRate = totalUsersCount > 0 
    ? ((activeSessionsCount / totalUsersCount) * 100).toFixed(1) + '%' 
    : '0%';

  const canManageAdmins = currentUser.role === 'Super Admin' || currentUser.role === 'Admin';
  
  const recentPosts = useMemo(() => {
    return [...posts].sort((a, b) => a.timestampVal - b.timestampVal).slice(0, 4);
  }, [posts]);

  const handleAddAdmin = () => {
    if (!newAdminName) return;
    const newAdmin = {
       id: Date.now(),
       name: newAdminName,
       role: 'Moderator',
       avatar: generateAvatar(newAdminName),
       isNew: true
    };
    setAdmins([...admins, newAdmin]);
    setNewAdminName('');
  };

  const handleRemoveAdmin = (id) => {
    setAdmins(admins.filter(a => a.id !== id));
  };

  const handleChangeRole = (id) => {
    setAdmins(admins.map(a => {
      if (a.id === id) {
        if (a.role === 'Super Admin') return a; 
        const roles = ['Admin', 'Moderator', 'Editor'];
        const currentIdx = roles.indexOf(a.role);
        if (currentIdx === -1) return a;
        const nextRole = roles[(currentIdx + 1) % roles.length];
        return { ...a, role: nextRole };
      }
      return a;
    }));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={totalUsersCount} icon={Users} trend="+12%" color="bg-indigo-500" />
        <StatCard title="Total Posts" value={posts.length} icon={FileText} trend="+5%" color="bg-blue-500" />
        <StatCard title="Active Sessions" value={activeSessionsCount} icon={Activity} trend="+18%" color="bg-emerald-500" />
        <StatCard title="Engagement Rate" value={engagementRate} icon={TrendingUp} trend="+2%" color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity Feed */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-800 dark:text-white">Recent Posts</h3>
            <button 
              onClick={() => setActiveTab('posts')}
              className="text-sm text-indigo-600 font-medium hover:text-indigo-700"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentPosts.map(post => {
              const author = users.find(u => u.id === post.userId);
              return (
                <div key={post.id} className="flex items-start space-x-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors group">
                  <div 
                    className="shrink-0 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => author && handleUserClick(author)}
                    title="View Profile"
                  >
                     <img src={author?.avatarUrl} className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" alt={author?.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate group-hover:text-indigo-600 transition-colors">
                      {post.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      by {author ? author.name : 'Unknown'}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{post.timestampLabel}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Admin Management Section */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 flex flex-col relative overflow-hidden">
          <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-4">Admin Team</h3>
          
          {!canManageAdmins && (
            <div className="absolute inset-0 bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center text-center p-6">
              <Lock className="w-8 h-8 text-slate-400 mb-2" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">View Only</p>
              <p className="text-xs text-slate-500">Only Admins can manage roles.</p>
            </div>
          )}

          <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
            {admins.map((admin) => (
              <div key={admin.id} className="flex items-center justify-between group">
                 <div className="flex items-center space-x-3">
                    <img src={admin.avatar} alt={admin.name} className="w-8 h-8 rounded-full bg-slate-100" />
                    <div>
                      <p className={`text-sm font-medium ${admin.id === currentUser.id ? 'text-indigo-600' : 'text-slate-800 dark:text-white'}`}>
                        {admin.name} {admin.id === currentUser.id && '(You)'}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">{admin.role}</p>
                    </div>
                 </div>
                 {canManageAdmins && admin.role !== 'Super Admin' && (
                   <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleChangeRole(admin.id)} title="Change Role" className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      {admin.id !== currentUser.id && (
                        <button onClick={() => handleRemoveAdmin(admin.id)} title="Remove Admin" className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <UserMinus className="w-4 h-4" />
                        </button>
                      )}
                   </div>
                 )}
              </div>
            ))}
          </div>
          
          {canManageAdmins && (
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
              <div className="flex gap-2">
                <input 
                    type="text" 
                    value={newAdminName}
                    onChange={(e) => setNewAdminName(e.target.value)}
                    placeholder="New Admin Name" 
                    className="flex-1 text-xs px-3 py-2 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button 
                  onClick={handleAddAdmin}
                  disabled={!newAdminName}
                  className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const UsersView = ({ filteredUsers, searchTerm, setSearchTerm, handleUserClick }) => (
  <div className="space-y-6 animate-fadeIn">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">User Directory</h2>
        <p className="text-slate-500 text-sm">Manage user accounts and permissions</p>
      </div>
      <div className="relative w-full sm:w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search users..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
        />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {filteredUsers.map(user => (
        <UserCard key={user.id} user={user} onClick={handleUserClick} />
      ))}
      {filteredUsers.length === 0 && (
        <div className="col-span-full text-center py-20 text-slate-400">
          No users found matching "{searchTerm}"
        </div>
      )}
    </div>
  </div>
);

const PostsView = ({ posts, users, handleDeletePost, onAuthorClick, canDelete }) => {
  const [filterType, setFilterType] = useState('latest');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Apply Filter
  const displayPosts = useMemo(() => {
    let sorted = [...posts];
    
    switch (filterType) {
      case 'oldest':
        sorted.sort((a, b) => b.timestampVal - a.timestampVal);
        break;
      case 'reach':
        sorted.sort((a, b) => b.reach - a.reach);
        break;
      case 'name':
        sorted.sort((a, b) => {
           const nameA = users.find(u => u.id === a.userId)?.name || '';
           const nameB = users.find(u => u.id === b.userId)?.name || '';
           return nameA.localeCompare(nameB);
        });
        break;
      case 'latest':
      default:
        sorted.sort((a, b) => a.timestampVal - b.timestampVal);
        break;
    }
    return sorted;
  }, [posts, filterType, users]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Global Feed</h2>
          <p className="text-slate-500 text-sm">Review recent activity across the platform</p>
        </div>
        <div className="relative">
           <button 
             onClick={() => setShowFilterMenu(!showFilterMenu)}
             className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center"
           >
             <Filter className="w-4 h-4 mr-2" />
             Filter: <span className="capitalize ml-1 font-bold">{filterType}</span>
             <ChevronDown className="w-4 h-4 ml-2" />
           </button>
           
           {showFilterMenu && (
             <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 z-20">
                {['latest', 'oldest', 'reach', 'name'].map(type => (
                  <button
                    key={type}
                    onClick={() => { setFilterType(type); setShowFilterMenu(false); }}
                    className={`w-full text-left px-4 py-2 text-sm capitalize hover:bg-slate-50 dark:hover:bg-slate-700 ${filterType === type ? 'text-indigo-600 font-bold' : 'text-slate-600 dark:text-slate-300'}`}
                  >
                    {type === 'name' ? 'User Name' : type === 'reach' ? 'Highest Reach' : type}
                  </button>
                ))}
             </div>
           )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        {displayPosts.map(post => (
          <PostCard 
            key={post.id} 
            post={post} 
            author={users.find(u => u.id === post.userId)} 
            onDelete={handleDeletePost}
            onAuthorClick={onAuthorClick}
            canDelete={canDelete}
          />
        ))}
      </div>
    </div>
  );
};

const UserDetailView = ({
  selectedUser,
  userPosts,
  setActiveTab,
  handleDeletePost,
  handleToggleBan,
  isEditing,
  editFormData,
  handleEditClick,
  handleCancelEdit,
  handleSaveEdit,
  handleInputChange,
  currentUser
}) => {
  // Messaging State
  const [isMessaging, setIsMessaging] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messageSuccess, setMessageSuccess] = useState(false);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setMessageSuccess(true);
    setMessageText('');
    setTimeout(() => {
      setMessageSuccess(false);
      setIsMessaging(false);
    }, 2000);
  };

  if (!selectedUser) return null;

  const canEditOrBan = currentUser.role === 'Super Admin' || currentUser.role === 'Admin' || currentUser.role === 'Moderator';
  const canDeletePost = currentUser.role === 'Super Admin' || currentUser.role === 'Admin' || currentUser.role === 'Moderator' || currentUser.role === 'Editor';

  return (
    <div className="space-y-8 animate-fadeIn">
      <button 
        onClick={() => setActiveTab('users')}
        className="flex items-center text-sm text-slate-500 hover:text-indigo-600 transition-colors"
      >
        <ChevronRight className="w-4 h-4 rotate-180 mr-1" />
        Back to Directory
      </button>

      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden">
         <div className="absolute top-0 right-0 p-6 opacity-10">
            <Users className="w-64 h-64 text-indigo-500" />
         </div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative flex-shrink-0">
              <img 
                src={selectedUser.avatarUrl} 
                alt={selectedUser.name} 
                className={`w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white dark:border-slate-800 shadow-xl bg-indigo-50 ${selectedUser.banned ? 'grayscale opacity-75' : ''}`}
              />
              {selectedUser.banned && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-red-600/20 w-full h-full rounded-full backdrop-blur-[1px]"></div>
                </div>
              )}
            </div>
            
            <div className="flex-1 w-full">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                {isEditing ? (
                  <input 
                    type="text" 
                    name="name" 
                    value={editFormData.name || ''} 
                    onChange={handleInputChange}
                    className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1 focus:ring-2 focus:ring-indigo-500 outline-none w-full md:w-auto"
                    placeholder="User Name"
                  />
                ) : (
                  <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
                    {selectedUser.name}
                  </h1>
                )}
                
                {selectedUser.banned ? (
                  <span className="px-3 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-rose-500/30 animate-pulse">
                    Banned
                  </span>
                ) : selectedUser.status === 'Away' ? (
                   <span className="px-3 py-1 rounded-lg bg-amber-400 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/30">
                    Away
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-500/30">
                    Active
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2 md:flex-row md:flex-wrap text-sm text-slate-500 dark:text-slate-400">
                {isEditing ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mt-2">
                     <div className="flex items-center">
                        <UserCheck className="w-4 h-4 mr-2 text-slate-400" />
                        <input type="text" name="username" value={editFormData.username || ''} onChange={handleInputChange} className="flex-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Username" />
                     </div>
                     <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-slate-400" />
                        <input type="email" name="email" value={editFormData.email || ''} onChange={handleInputChange} className="flex-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Email" />
                     </div>
                     <div className="flex items-center">
                        <Globe className="w-4 h-4 mr-2 text-slate-400" />
                        <input type="text" name="website" value={editFormData.website || ''} onChange={handleInputChange} className="flex-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Website" />
                     </div>
                     <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-slate-400" />
                        <input type="text" name="phone" value={editFormData.phone || ''} onChange={handleInputChange} className="flex-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Phone" />
                     </div>
                  </div>
                ) : (
                  <>
                    <span className="flex items-center mr-4 mb-2"><UserCheck className="w-4 h-4 mr-2" /> @{selectedUser.username}</span>
                    <span className="flex items-center mr-4 mb-2"><Mail className="w-4 h-4 mr-2" /> {selectedUser.email}</span>
                    <span className="flex items-center mr-4 mb-2"><Globe className="w-4 h-4 mr-2" /> {selectedUser.website}</span>
                    <span className="flex items-center mr-4 mb-2"><Phone className="w-4 h-4 mr-2" /> {selectedUser.phone}</span>
                  </>
                )}
              </div>
            </div>
            
            {/* Permission Gated Actions */}
            <div className="flex gap-3 mt-4 md:mt-0 flex-col sm:flex-row">
                {isEditing ? (
                  <>
                     <button 
                      onClick={handleSaveEdit}
                      className="px-6 py-2 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition-colors flex items-center justify-center shadow-lg shadow-emerald-500/30"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </button>
                    <button 
                      onClick={handleCancelEdit}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    {/* Message User Button */}
                    <button 
                      onClick={() => setIsMessaging(!isMessaging)}
                      className="px-6 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors flex items-center justify-center"
                    >
                      <MessageSquarePlus className="w-4 h-4 mr-2" />
                      Message
                    </button>

                    {canEditOrBan && (
                      <>
                        <button 
                          onClick={handleEditClick}
                          className="px-6 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-200 transition-colors flex items-center justify-center"
                        >
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit Profile
                        </button>
                        <button 
                          onClick={() => handleToggleBan(selectedUser.id)}
                          className={`px-6 py-2 rounded-xl font-medium transition-colors flex items-center justify-center shadow-lg ${
                            selectedUser.banned 
                              ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 shadow-emerald-500/10' 
                              : 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-900/40 shadow-rose-500/10'
                          }`}
                        >
                          {selectedUser.banned ? (
                            <>
                              <ShieldCheck className="w-4 h-4 mr-2" />
                              Unban User
                            </>
                          ) : (
                            <>
                              <ShieldAlert className="w-4 h-4 mr-2" />
                              Ban User
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </>
                )}
            </div>
         </div>
      </div>

      {/* Messaging Area */}
      {isMessaging && (
        <div className="bg-indigo-50 dark:bg-indigo-900/10 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-900/30 animate-fadeIn mb-8">
           <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-indigo-900 dark:text-indigo-300">Send Message to {selectedUser.name}</h3>
              <button onClick={() => setIsMessaging(false)}><X className="w-4 h-4 text-indigo-400" /></button>
           </div>
           
           {messageSuccess ? (
             <div className="bg-emerald-100 text-emerald-700 p-4 rounded-xl flex items-center justify-center animate-fadeIn">
                <Check className="w-5 h-5 mr-2" />
                Message sent successfully!
             </div>
           ) : (
             <div className="flex gap-2">
                <input 
                  type="text" 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type your message here..."
                  className="flex-1 px-4 py-3 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button 
                  onClick={handleSendMessage}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30"
                >
                  <Send className="w-5 h-5" />
                </button>
             </div>
           )}
        </div>
      )}

      {/* User Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Sidebar Info */}
         <div className="space-y-6">
           <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
              <h3 className="font-bold text-slate-800 dark:text-white mb-4">Address Info</h3>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                {isEditing ? (
                  <div className="space-y-3">
                    <input type="text" name="street" value={editFormData.address?.street || ''} onChange={(e) => handleInputChange(e, 'address')} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Street" />
                    <input type="text" name="city" value={editFormData.address?.city || ''} onChange={(e) => handleInputChange(e, 'address')} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="City" />
                    <input type="text" name="zipcode" value={editFormData.address?.zipcode || ''} onChange={(e) => handleInputChange(e, 'address')} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Zipcode" />
                  </div>
                ) : (
                  <>
                     <PseudoMap address={selectedUser.address} />
                     <div className="mt-3">
                        <p className="font-semibold text-slate-800 dark:text-white">{selectedUser.address.street}, {selectedUser.address.suite}</p>
                        <p>{selectedUser.address.city}, {selectedUser.address.zipcode}</p>
                     </div>
                  </>
                )}
              </div>
           </div>
           
           <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
              <h3 className="font-bold text-slate-800 dark:text-white mb-4">Company</h3>
              <div className="space-y-1">
                {isEditing ? (
                  <div className="space-y-3">
                     <input type="text" name="name" value={editFormData.company?.name || ''} onChange={(e) => handleInputChange(e, 'company')} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none font-medium" placeholder="Company Name" />
                     <textarea name="catchPhrase" value={editFormData.company?.catchPhrase || ''} onChange={(e) => handleInputChange(e, 'company')} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none text-sm resize-none" rows="2" placeholder="Catch Phrase" />
                     <input type="text" name="bs" value={editFormData.company?.bs || ''} onChange={(e) => handleInputChange(e, 'company')} className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none text-xs" placeholder="BS" />
                  </div>
                ) : (
                  <>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{selectedUser.company.name}</p>
                    <p className="text-sm text-slate-500 italic">"{selectedUser.company.catchPhrase}"</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 text-xs rounded">
                      {selectedUser.company.bs}
                    </span>
                  </>
                )}
              </div>
           </div>
         </div>

         {/* Feed */}
         <div className="lg:col-span-2">
            <h3 className="font-bold text-xl text-slate-800 dark:text-white mb-6">Recent Posts ({userPosts.length})</h3>
            <div className="space-y-4">
              {userPosts.map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  author={selectedUser} 
                  onDelete={handleDeletePost}
                  canDelete={canDeletePost}
                />
              ))}
              {userPosts.length === 0 && (
                <div className="text-center py-10 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300">
                  <p className="text-slate-500">This user hasn't posted anything yet.</p>
                </div>
              )}
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Main Application ---

export default function App() {
  // State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [deletedPosts, setDeletedPosts] = useState([]); // New state for deleted posts
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  const [admins, setAdmins] = useState([
    { id: 1, name: 'John Doe', role: 'Super Admin', avatar: generateAvatar('John Doe') },
    { id: 2, name: 'Jane Smith', role: 'Admin', avatar: generateAvatar('Jane Smith') },
    { id: 3, name: 'Mike Ross', role: 'Moderator', avatar: generateAvatar('Mike Ross') },
    { id: 4, name: 'Sarah Lee', role: 'Editor', avatar: generateAvatar('Sarah Lee') }
  ]);
  const [currentAdmin, setCurrentAdmin] = useState(admins[0]);
  const [isSwitchingAdmin, setIsSwitchingAdmin] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({});

  const canDeleteGlobal = currentAdmin.role === 'Super Admin' || currentAdmin.role === 'Admin' || currentAdmin.role === 'Editor' || currentAdmin.role === 'Moderator';

  // Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, postsRes] = await Promise.all([
          fetch('https://jsonplaceholder.typicode.com/users'),
          fetch('https://jsonplaceholder.typicode.com/posts')
        ]);
        
        const usersData = await usersRes.json();
        const postsData = await postsRes.json();

        setTimeout(() => {
          const processedUsers = usersData.map(u => ({ 
            ...u, 
            banned: false,
            status: Math.random() > 0.8 ? 'Away' : 'Active',
            avatarUrl: generateAvatar(u.username)
          }));
          setUsers(processedUsers);

          const processedPosts = shuffleArray([...postsData]).map(p => {
             const timeData = generateRandomTime();
             return {
               ...p,
               timestampVal: timeData.value,
               timestampLabel: timeData.label,
               reach: Math.floor(Math.random() * 5000) + 100,
               comments: generateComments()
             };
          });
          setPosts(processedPosts);
          
          const newNotifs = processedPosts.slice(0, 5).map((p, i) => {
             const author = processedUsers.find(u => u.id === p.userId);
             return {
                id: i,
                user: author?.name || 'User',
                action: 'uploaded a new post',
                time: p.timestampLabel,
                read: false
             };
          });
          setNotifications(newNotifs);

          setLoading(false);
        }, 800);
      } catch (error) {
        console.error("Failed to fetch data", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handlers
  const handleDeletePost = (postId) => {
    const postToDelete = posts.find(p => p.id === postId);
    if (postToDelete) {
      const author = users.find(u => u.id === postToDelete.userId);
      setDeletedPosts([...deletedPosts, { 
        ...postToDelete, 
        deletedBy: currentAdmin.name,
        authorName: author ? author.name : 'Unknown'
      }]);
      setPosts(prev => prev.filter(p => p.id !== postId));
    }
  };

  const handleRestorePost = (postId) => {
    const postToRestore = deletedPosts.find(p => p.id === postId);
    if (postToRestore) {
      const { deletedBy, authorName, ...rest } = postToRestore;
      setPosts([rest, ...posts]);
      setDeletedPosts(deletedPosts.filter(p => p.id !== postId));
    }
  };

  const handleToggleBan = (userId) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, banned: !u.banned } : u
    ));
    if (selectedUser?.id === userId) {
      setSelectedUser(prev => ({ ...prev, banned: !prev.banned }));
    }
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsEditing(false);
    setActiveTab('user_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditClick = () => {
    setEditFormData(JSON.parse(JSON.stringify(selectedUser)));
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditFormData({});
  };

  const handleSaveEdit = () => {
    const updatedUsers = users.map(u => u.id === selectedUser.id ? { ...editFormData } : u);
    setUsers(updatedUsers);
    setSelectedUser(editFormData);
    setIsEditing(false);
  };

  const handleInputChange = (e, section = null) => {
    const { name, value } = e.target;
    if (section === 'address') {
      setEditFormData(prev => ({ ...prev, address: { ...prev.address, [name]: value } }));
    } else if (section === 'company') {
      setEditFormData(prev => ({ ...prev, company: { ...prev.company, [name]: value } }));
    } else {
      setEditFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSwitchAdmin = (admin) => {
    setCurrentAdmin(admin);
    setIsSwitchingAdmin(false);
    setActiveTab('dashboard'); 
  };

  const handleChangeAvatar = (seed) => {
    const newAvatar = generateAvatar(seed);
    const updatedAdmins = admins.map(a => a.id === currentAdmin.id ? { ...a, avatar: newAvatar } : a);
    setAdmins(updatedAdmins);
    setCurrentAdmin({ ...currentAdmin, avatar: newAvatar });
    setShowAvatarPicker(false);
  };

  const handleMarkAllRead = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  // Derived State
  const filteredUsers = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase();
    return users.filter(user => 
      user.name.toLowerCase().includes(lowerTerm) ||
      user.email.toLowerCase().includes(lowerTerm) ||
      user.username.toLowerCase().includes(lowerTerm)
    );
  }, [users, searchTerm]);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => 
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [posts, searchTerm]);

  const userPosts = useMemo(() => {
    if (!selectedUser) return [];
    return posts.filter(post => post.userId === selectedUser.id);
  }, [posts, selectedUser]);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-900' : 'bg-slate-50'} transition-colors duration-300 font-sans text-slate-900`}>
      
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between lg:justify-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Nexus</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-slate-500">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'users', icon: Users, label: 'Users' },
              { id: 'posts', icon: FileText, label: 'Posts' },
              { id: 'deleted_posts', icon: Archive, label: 'Deleted Posts' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                  if(item.id !== 'users') setSelectedUser(null);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  activeTab === item.id || (activeTab === 'user_detail' && item.id === 'users')
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-semibold shadow-sm' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-500'}`} />
                <span>{item.label}</span>
                {(activeTab === item.id || (activeTab === 'user_detail' && item.id === 'users')) && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100 dark:border-slate-700">
             <button 
                onClick={() => setIsSwitchingAdmin(true)}
                className="flex items-center space-x-3 w-full px-4 py-3 text-slate-500 hover:text-red-500 transition-colors"
             >
               <LogOut className="w-5 h-5" />
               <span>Switch Account</span>
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:ml-64 min-h-screen flex flex-col">
        <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden mr-4 text-slate-500">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white capitalize hidden sm:block">
              {activeTab === 'user_detail' ? 'User Profile' : (activeTab === 'deleted_posts' ? 'Deleted Posts' : activeTab)}
            </h1>
          </div>

          <div className="flex items-center space-x-4 relative">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            
            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 relative rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                   <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-800"></span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 z-50 animate-fadeIn">
                   <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                      <h3 className="font-bold text-slate-800 dark:text-white">Notifications</h3>
                      {notifications.length > 0 && (
                        <button onClick={handleMarkAllRead} className="text-xs text-indigo-500 font-medium hover:text-indigo-600">Mark all read</button>
                      )}
                   </div>
                   <div className="max-h-64 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((n, i) => (
                          <div key={i} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                             <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                                   <FileText className="w-4 h-4" />
                                </div>
                                <div>
                                   <p className="text-sm text-slate-800 dark:text-slate-200"><span className="font-bold">{n.user}</span> {n.action}</p>
                                   <p className="text-xs text-slate-500 mt-1">{n.time}</p>
                                </div>
                             </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center text-slate-500 text-sm">
                           No new notifications.
                        </div>
                      )}
                   </div>
                </div>
              )}
            </div>

            {/* Admin Profile */}
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200 dark:border-slate-600">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 dark:text-white">{currentAdmin.name}</p>
                <p className="text-xs text-slate-500">{currentAdmin.role}</p>
              </div>
              <div 
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 cursor-pointer relative"
                onClick={() => setShowAvatarPicker(!showAvatarPicker)}
              >
                <div className="w-full h-full rounded-full bg-white dark:bg-slate-800 p-0.5 relative group">
                   <img 
                    src={currentAdmin.avatar} 
                    alt="Admin" 
                    className="w-full h-full rounded-full"
                   />
                   <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-4 h-4 text-white" />
                   </div>
                </div>
              </div>
            </div>
            
            {/* Avatar Picker Popup */}
            {showAvatarPicker && (
              <div className="absolute top-16 right-0 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 z-50 animate-fadeIn p-4">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800 dark:text-white text-sm">Choose Avatar</h3>
                    <button onClick={() => setShowAvatarPicker(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                 </div>
                 <div className="grid grid-cols-4 gap-2">
                    {AVAILABLE_AVATARS.map((seed) => (
                      <button 
                        key={seed}
                        onClick={() => handleChangeAvatar(seed)}
                        className="w-12 h-12 rounded-full border border-slate-200 hover:border-indigo-500 hover:scale-105 transition-all p-1 bg-slate-50"
                      >
                        <img src={generateAvatar(seed)} alt={seed} className="w-full h-full rounded-full" />
                      </button>
                    ))}
                 </div>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {loading ? (
             <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
                </div>
                <div className="space-y-4">
                  {[1,2,3].map(i => <Skeleton key={i} className="h-24 rounded-2xl" />)}
                </div>
             </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView 
                  users={users} 
                  posts={posts} 
                  setActiveTab={setActiveTab} 
                  admins={admins}
                  setAdmins={setAdmins}
                  currentUser={currentAdmin}
                  handleUserClick={handleUserClick}
                />
              )}
              {activeTab === 'users' && (
                <UsersView 
                  filteredUsers={filteredUsers} 
                  searchTerm={searchTerm} 
                  setSearchTerm={setSearchTerm} 
                  handleUserClick={handleUserClick} 
                />
              )}
              {activeTab === 'posts' && (
                <PostsView 
                  posts={filteredPosts} 
                  users={users} 
                  handleDeletePost={handleDeletePost}
                  onAuthorClick={handleUserClick}
                  canDelete={canDeleteGlobal}
                />
              )}
              {activeTab === 'deleted_posts' && (
                <DeletedPostsView 
                  deletedPosts={deletedPosts} 
                  handleRestorePost={handleRestorePost} 
                />
              )}
              {activeTab === 'user_detail' && (
                <UserDetailView 
                  selectedUser={selectedUser}
                  userPosts={userPosts}
                  setActiveTab={setActiveTab}
                  handleDeletePost={handleDeletePost}
                  handleToggleBan={handleToggleBan}
                  isEditing={isEditing}
                  editFormData={editFormData}
                  handleEditClick={handleEditClick}
                  handleCancelEdit={handleCancelEdit}
                  handleSaveEdit={handleSaveEdit}
                  handleInputChange={handleInputChange}
                  currentUser={currentAdmin}
                />
              )}
            </>
          )}
        </div>
      </main>
      
      {/* Switch Admin Modal */}
      {isSwitchingAdmin && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
           <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-700 shadow-2xl">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Switch Admin Account</h2>
              <div className="space-y-3 mb-6">
                 {admins.map(admin => (
                   <button 
                      key={admin.id}
                      onClick={() => handleSwitchAdmin(admin)}
                      className={`w-full flex items-center p-3 rounded-xl border transition-all ${
                        currentAdmin.id === admin.id 
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 ring-1 ring-indigo-500' 
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                   >
                      <img src={admin.avatar} alt={admin.name} className="w-10 h-10 rounded-full bg-slate-100 mr-3" />
                      <div className="text-left">
                         <p className="font-bold text-slate-800 dark:text-white text-sm">{admin.name}</p>
                         <p className="text-xs text-slate-500">{admin.role}</p>
                      </div>
                      {currentAdmin.id === admin.id && <Check className="ml-auto w-5 h-5 text-indigo-500" />}
                   </button>
                 ))}
              </div>
              <button 
                onClick={() => setIsSwitchingAdmin(false)}
                className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
           </div>
        </div>
      )}
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
}